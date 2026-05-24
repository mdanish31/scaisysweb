/*
  # SCAISYS Core Database Schema

  ## Overview
  Creates all tables required for the SCAISYS e-invoice SaaS platform.

  ## New Tables
  1. `profiles` - Extended user profiles linked to auth.users with role column
  2. `contact_submissions` - Contact form submissions from all user types
  3. `token_reservations` - Token reservation requests for implementation support
  4. `channel_partner_leads` - Leads submitted by channel partners (unique trade license)
  5. `knowledge_resources` - Admin-managed knowledge base articles/links
  6. `forum_posts` - Discussion forum posts by users
  7. `forum_comments` - Replies to forum posts
  8. `faqs` - Frequently asked questions (admin managed)
  9. `webinar_recordings` - Past event and webinar recordings

  ## Security
  - RLS enabled on all tables
  - Role-based access policies
  - Unique constraint on trade_license_number in channel_partner_leads

  ## Indexes
  - Indexes on frequently queried columns (user_id, created_at, category, role)
*/

-- ============================================================
-- PROFILES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name text NOT NULL DEFAULT '',
  company_name text DEFAULT '',
  email text NOT NULL DEFAULT '',
  phone text DEFAULT '',
  country text DEFAULT '',
  role text NOT NULL DEFAULT 'corporate' CHECK (role IN ('corporate', 'sme', 'asp', 'erp_si', 'channel_partner', 'admin')),
  avatar_url text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Admins can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
CREATE INDEX IF NOT EXISTS idx_profiles_email ON profiles(email);

-- ============================================================
-- CONTACT SUBMISSIONS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text NOT NULL DEFAULT '',
  email text NOT NULL,
  phone text DEFAULT '',
  country text DEFAULT '',
  user_type text NOT NULL DEFAULT 'corporate' CHECK (user_type IN ('corporate', 'e_invoice_provider', 'erp_product_company', 'system_integrator')),
  message text DEFAULT '',
  requirement_details text DEFAULT '',
  status text DEFAULT 'new' CHECK (status IN ('new', 'in_progress', 'resolved', 'closed')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert contact submissions"
  ON contact_submissions FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view all contact submissions"
  ON contact_submissions FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can update contact submissions"
  ON contact_submissions FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE INDEX IF NOT EXISTS idx_contact_submissions_user_type ON contact_submissions(user_type);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_created_at ON contact_submissions(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contact_submissions_status ON contact_submissions(status);

-- ============================================================
-- TOKEN RESERVATIONS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS token_reservations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  company_name text NOT NULL DEFAULT '',
  email text NOT NULL,
  phone text DEFAULT '',
  trade_license_number text DEFAULT '',
  country text DEFAULT '',
  expected_timeline text DEFAULT '',
  support_required text DEFAULT '',
  user_type text NOT NULL DEFAULT 'corporate' CHECK (user_type IN ('corporate', 'sme', 'asp', 'erp_si', 'system_integrator')),
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'rejected', 'completed')),
  token_number text DEFAULT '',
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE token_reservations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert token reservations"
  ON token_reservations FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE POLICY "Admins can view all token reservations"
  ON token_reservations FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can update token reservations"
  ON token_reservations FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE INDEX IF NOT EXISTS idx_token_reservations_email ON token_reservations(email);
CREATE INDEX IF NOT EXISTS idx_token_reservations_created_at ON token_reservations(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_token_reservations_status ON token_reservations(status);

-- ============================================================
-- CHANNEL PARTNER LEADS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS channel_partner_leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  partner_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  lead_company_name text NOT NULL,
  contact_person text NOT NULL,
  email text NOT NULL,
  phone text DEFAULT '',
  country text DEFAULT '',
  trade_license_number text UNIQUE NOT NULL,
  lead_type text DEFAULT 'corporate' CHECK (lead_type IN ('corporate', 'sme', 'asp', 'erp_si', 'system_integrator')),
  requirement text DEFAULT '',
  estimated_project_size text DEFAULT '',
  notes text DEFAULT '',
  status text DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'proposal', 'won', 'lost')),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE channel_partner_leads ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Channel partners can insert leads"
  ON channel_partner_leads FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = partner_id AND
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'channel_partner'
    )
  );

CREATE POLICY "Channel partners can view own leads"
  ON channel_partner_leads FOR SELECT
  TO authenticated
  USING (
    auth.uid() = partner_id OR
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Channel partners can update own leads"
  ON channel_partner_leads FOR UPDATE
  TO authenticated
  USING (auth.uid() = partner_id)
  WITH CHECK (auth.uid() = partner_id);

CREATE POLICY "Admins can update all leads"
  ON channel_partner_leads FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE INDEX IF NOT EXISTS idx_channel_partner_leads_partner_id ON channel_partner_leads(partner_id);
CREATE INDEX IF NOT EXISTS idx_channel_partner_leads_trade_license ON channel_partner_leads(trade_license_number);
CREATE INDEX IF NOT EXISTS idx_channel_partner_leads_created_at ON channel_partner_leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_channel_partner_leads_status ON channel_partner_leads(status);

-- ============================================================
-- KNOWLEDGE RESOURCES TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS knowledge_resources (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  content text DEFAULT '',
  category text NOT NULL DEFAULT 'regulations' CHECK (category IN ('regulations', 'resources', 'news', 'announcements')),
  url text DEFAULT '',
  thumbnail_url text DEFAULT '',
  is_published boolean DEFAULT false,
  published_at timestamptz DEFAULT now(),
  author_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE knowledge_resources ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published knowledge resources"
  ON knowledge_resources FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can view all knowledge resources"
  ON knowledge_resources FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can insert knowledge resources"
  ON knowledge_resources FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can update knowledge resources"
  ON knowledge_resources FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE INDEX IF NOT EXISTS idx_knowledge_resources_category ON knowledge_resources(category);
CREATE INDEX IF NOT EXISTS idx_knowledge_resources_published ON knowledge_resources(is_published, published_at DESC);

-- ============================================================
-- FORUM POSTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS forum_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  author_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  author_name text NOT NULL DEFAULT 'Anonymous',
  title text NOT NULL,
  content text NOT NULL,
  category text DEFAULT 'general' CHECK (category IN ('general', 'compliance', 'erp_integration', 'technical', 'business')),
  views_count integer DEFAULT 0,
  likes_count integer DEFAULT 0,
  is_pinned boolean DEFAULT false,
  is_closed boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE forum_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view forum posts"
  ON forum_posts FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert forum posts"
  ON forum_posts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update own posts"
  ON forum_posts FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Admins can update all posts"
  ON forum_posts FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE INDEX IF NOT EXISTS idx_forum_posts_author_id ON forum_posts(author_id);
CREATE INDEX IF NOT EXISTS idx_forum_posts_created_at ON forum_posts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_forum_posts_category ON forum_posts(category);

-- ============================================================
-- FORUM COMMENTS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS forum_comments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  post_id uuid NOT NULL REFERENCES forum_posts(id) ON DELETE CASCADE,
  author_id uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  author_name text NOT NULL DEFAULT 'Anonymous',
  content text NOT NULL,
  likes_count integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE forum_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view forum comments"
  ON forum_comments FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert comments"
  ON forum_comments FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Authors can update own comments"
  ON forum_comments FOR UPDATE
  TO authenticated
  USING (auth.uid() = author_id)
  WITH CHECK (auth.uid() = author_id);

CREATE POLICY "Admins can update all comments"
  ON forum_comments FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE INDEX IF NOT EXISTS idx_forum_comments_post_id ON forum_comments(post_id);
CREATE INDEX IF NOT EXISTS idx_forum_comments_author_id ON forum_comments(author_id);
CREATE INDEX IF NOT EXISTS idx_forum_comments_created_at ON forum_comments(created_at);

-- ============================================================
-- FAQS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS faqs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  question text NOT NULL,
  answer text NOT NULL,
  category text DEFAULT 'general' CHECK (category IN ('general', 'implementation', 'erp', 'partnership', 'token', 'compliance')),
  sort_order integer DEFAULT 0,
  is_published boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE faqs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published faqs"
  ON faqs FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can view all faqs"
  ON faqs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can insert faqs"
  ON faqs FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can update faqs"
  ON faqs FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE INDEX IF NOT EXISTS idx_faqs_category ON faqs(category);
CREATE INDEX IF NOT EXISTS idx_faqs_sort_order ON faqs(sort_order);

-- ============================================================
-- WEBINAR RECORDINGS TABLE
-- ============================================================
CREATE TABLE IF NOT EXISTS webinar_recordings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  presenter text DEFAULT '',
  video_url text DEFAULT '',
  thumbnail_url text DEFAULT '',
  duration_minutes integer DEFAULT 0,
  event_date date,
  tags text[] DEFAULT '{}',
  views_count integer DEFAULT 0,
  is_published boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE webinar_recordings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view published webinar recordings"
  ON webinar_recordings FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Admins can view all webinar recordings"
  ON webinar_recordings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can insert webinar recordings"
  ON webinar_recordings FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE POLICY "Admins can update webinar recordings"
  ON webinar_recordings FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p WHERE p.id = auth.uid() AND p.role = 'admin'
    )
  );

CREATE INDEX IF NOT EXISTS idx_webinar_recordings_event_date ON webinar_recordings(event_date DESC);
CREATE INDEX IF NOT EXISTS idx_webinar_recordings_published ON webinar_recordings(is_published);
