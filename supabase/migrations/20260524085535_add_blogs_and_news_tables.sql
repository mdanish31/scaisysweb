/*
  # Add Blogs and News Announcements Tables

  1. New Tables
    - `blogs`
      - `id` (uuid, primary key)
      - `title` (text, not null)
      - `slug` (text, unique, not null) — URL-friendly identifier
      - `excerpt` (text) — short summary shown in listing
      - `content` (text) — full rich text / markdown content
      - `category` (text) — e.g., 'E-Invoice Insights', 'AI Automation', 'ERP Resources', 'Industry Updates'
      - `author_name` (text)
      - `thumbnail_url` (text)
      - `tags` (text[]) — array of tag strings
      - `views_count` (int, default 0)
      - `is_published` (bool, default false)
      - `published_at` (timestamptz)
      - `created_by` (uuid, FK to auth.users)
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

    - `news_announcements`
      - `id` (uuid, primary key)
      - `title` (text, not null)
      - `summary` (text)
      - `content` (text)
      - `category` (text) — e.g., 'Product Update', 'Regulatory', 'Company News'
      - `source_url` (text) — external link if applicable
      - `thumbnail_url` (text)
      - `is_published` (bool, default false)
      - `published_at` (timestamptz)
      - `created_by` (uuid, FK to auth.users)
      - `created_at` (timestamptz, default now())
      - `updated_at` (timestamptz, default now())

  2. Security
    - Enable RLS on both tables
    - Public can read published records
    - Only admin users (via profiles.role = 'admin') can insert/update/delete

  3. Notes
    - `slug` on blogs is unique to support clean URLs
    - Both tables use soft-publishing via `is_published` flag
*/

-- ── Blogs ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS blogs (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title           text NOT NULL,
  slug            text UNIQUE NOT NULL,
  excerpt         text DEFAULT '',
  content         text DEFAULT '',
  category        text DEFAULT 'General',
  author_name     text DEFAULT 'SCAISYS Team',
  thumbnail_url   text DEFAULT '',
  tags            text[] DEFAULT '{}',
  views_count     int DEFAULT 0,
  is_published    boolean DEFAULT false,
  published_at    timestamptz,
  created_by      uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at      timestamptz DEFAULT now(),
  updated_at      timestamptz DEFAULT now()
);

ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published blogs"
  ON blogs FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admins can read all blogs"
  ON blogs FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can insert blogs"
  ON blogs FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can update blogs"
  ON blogs FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can delete blogs"
  ON blogs FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- ── News Announcements ─────────────────────────────
CREATE TABLE IF NOT EXISTS news_announcements (
  id              uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title           text NOT NULL,
  summary         text DEFAULT '',
  content         text DEFAULT '',
  category        text DEFAULT 'Company News',
  source_url      text DEFAULT '',
  thumbnail_url   text DEFAULT '',
  is_published    boolean DEFAULT false,
  published_at    timestamptz,
  created_by      uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  created_at      timestamptz DEFAULT now(),
  updated_at      timestamptz DEFAULT now()
);

ALTER TABLE news_announcements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published news"
  ON news_announcements FOR SELECT
  USING (is_published = true);

CREATE POLICY "Admins can read all news"
  ON news_announcements FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can insert news"
  ON news_announcements FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can update news"
  ON news_announcements FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

CREATE POLICY "Admins can delete news"
  ON news_announcements FOR DELETE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles
      WHERE profiles.id = auth.uid()
      AND profiles.role = 'admin'
    )
  );

-- ── Seed sample data ───────────────────────────────
INSERT INTO blogs (title, slug, excerpt, content, category, author_name, is_published, published_at, tags)
VALUES
  (
    'UAE ZATCA E-Invoice Phase 2: Everything You Need to Know',
    'uae-zatca-einvoice-phase-2-guide',
    'A comprehensive guide to ZATCA e-invoice Phase 2 compliance requirements, timelines, and technical specifications for businesses in Saudi Arabia.',
    'Saudi Arabia''s Zakat, Tax and Customs Authority (ZATCA) has mandated e-invoicing for all VAT-registered businesses. Phase 2 (Integration Phase) introduces real-time invoice reporting and clearance requirements...',
    'E-Invoice Insights',
    'SCAISYS Team',
    true,
    now() - interval '5 days',
    ARRAY['ZATCA', 'Saudi Arabia', 'Compliance', 'Phase 2']
  ),
  (
    'How AI is Transforming E-Invoice Implementation',
    'ai-transforming-einvoice-implementation',
    'Discover how artificial intelligence is revolutionizing the way businesses implement e-invoicing — reducing costs, eliminating errors, and accelerating timelines.',
    'Traditional e-invoice implementations take months and cost hundreds of thousands of dollars. AI-augmented approaches are changing this dramatically...',
    'AI & Automation',
    'SCAISYS Team',
    true,
    now() - interval '10 days',
    ARRAY['AI', 'Automation', 'Implementation', 'Innovation']
  ),
  (
    'ERP Integration Best Practices for E-Invoice Compliance',
    'erp-integration-best-practices-einvoice',
    'Learn the top strategies for integrating e-invoice compliance modules into SAP, Oracle, and other major ERP platforms without disrupting operations.',
    'ERP integration for e-invoicing requires careful planning, API design, and change management. Here are the key best practices...',
    'ERP Resources',
    'SCAISYS Team',
    true,
    now() - interval '15 days',
    ARRAY['ERP', 'SAP', 'Oracle', 'Integration', 'Best Practices']
  )
ON CONFLICT (slug) DO NOTHING;

INSERT INTO news_announcements (title, summary, category, is_published, published_at)
VALUES
  (
    'SCAISYS Launches AI-Powered Compliance Engine for GCC Markets',
    'SCAISYS today announced the general availability of its AI-powered e-invoice compliance engine, supporting ZATCA, UAE, and Singapore e-invoice frameworks from a single platform.',
    'Product Update',
    true,
    now() - interval '3 days'
  ),
  (
    'Saudi Arabia Extends ZATCA Phase 2 Wave 6 Deadline',
    'The Zakat, Tax and Customs Authority has announced a 3-month extension for Wave 6 businesses to integrate with the Fatoora platform.',
    'Regulatory',
    true,
    now() - interval '7 days'
  ),
  (
    'SCAISYS Partners with Leading ERP Providers in the GCC Region',
    'Strategic partnerships announced with five major ERP providers to deliver seamless e-invoice compliance for their combined customer base.',
    'Company News',
    true,
    now() - interval '14 days'
  )
ON CONFLICT DO NOTHING;
