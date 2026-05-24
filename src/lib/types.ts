export type UserRole = 'corporate' | 'sme' | 'asp' | 'erp_si' | 'channel_partner' | 'admin';

export interface Profile {
  id: string;
  full_name: string;
  company_name: string;
  email: string;
  phone: string;
  country: string;
  role: UserRole;
  avatar_url: string;
  created_at: string;
  updated_at: string;
}

export interface ContactSubmission {
  id: string;
  full_name: string;
  company_name: string;
  email: string;
  phone: string;
  country: string;
  user_type: string;
  message: string;
  requirement_details: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface TokenReservation {
  id: string;
  full_name: string;
  company_name: string;
  email: string;
  phone: string;
  trade_license_number: string;
  country: string;
  expected_timeline: string;
  support_required: string;
  user_type: string;
  status: string;
  token_number: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface ChannelPartnerLead {
  id: string;
  partner_id: string;
  lead_company_name: string;
  contact_person: string;
  email: string;
  phone: string;
  country: string;
  trade_license_number: string;
  lead_type: string;
  requirement: string;
  estimated_project_size: string;
  notes: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface KnowledgeResource {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  url: string;
  thumbnail_url: string;
  is_published: boolean;
  published_at: string;
  created_at: string;
}

export interface ForumPost {
  id: string;
  author_id: string;
  author_name: string;
  title: string;
  content: string;
  category: string;
  views_count: number;
  likes_count: number;
  is_pinned: boolean;
  is_closed: boolean;
  created_at: string;
  updated_at: string;
  comments?: ForumComment[];
}

export interface ForumComment {
  id: string;
  post_id: string;
  author_id: string;
  author_name: string;
  content: string;
  likes_count: number;
  created_at: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
  is_published: boolean;
}

export interface WebinarRecording {
  id: string;
  title: string;
  description: string;
  presenter: string;
  video_url: string;
  thumbnail_url: string;
  duration_minutes: number;
  event_date: string;
  tags: string[];
  views_count: number;
  is_published: boolean;
  created_at: string;
}
