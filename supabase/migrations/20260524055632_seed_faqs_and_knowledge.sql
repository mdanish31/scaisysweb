/*
  # Seed Initial FAQ and Knowledge Resource Data

  ## Overview
  Inserts default FAQ entries and sample knowledge resources to populate
  the platform with useful initial content.

  ## Data Added
  - 9 FAQ entries covering common e-invoice questions
  - 4 sample knowledge resources across different categories
*/

INSERT INTO faqs (question, answer, category, sort_order, is_published) VALUES
(
  'What is e-invoicing?',
  'E-invoicing (electronic invoicing) is the automated digital exchange of invoice documents between buyers and suppliers in a structured data format. Unlike PDF invoices sent via email, true e-invoices are machine-readable, enabling automated processing, compliance validation, and seamless integration with accounting and ERP systems. Many governments globally are mandating e-invoicing to improve tax compliance and reduce VAT fraud.',
  'general', 1, true
),
(
  'How long does e-invoice implementation take?',
  'Implementation timelines vary based on company size and ERP complexity. Typically: SMEs take 4-8 weeks, mid-market companies take 8-16 weeks, and large enterprises take 16-24 weeks. With SCAISYS AI-augmented implementation teams and our pre-built connectors, we can reduce these timelines by up to 40% compared to traditional approaches.',
  'implementation', 2, true
),
(
  'Can SCAISYS integrate with my ERP system?',
  'Yes. SCAISYS has pre-built connectors and integration accelerators for all major ERP systems including SAP, Oracle, Microsoft Dynamics 365, Odoo, Sage, and more. Our AI-enabled platform handles data mapping, transformation, and validation automatically, significantly reducing the technical effort required for integration.',
  'erp', 3, true
),
(
  'Does SCAISYS support SMEs?',
  'Absolutely. SCAISYS offers tailored SME packages that include simplified onboarding, a user-friendly portal for manual invoice submission, and affordable subscription plans. SMEs benefit from the same compliance standards as large enterprises without needing complex IT infrastructure.',
  'general', 4, true
),
(
  'Can ERP companies partner with SCAISYS?',
  'Yes. SCAISYS offers a structured ERP/SI Partnership Program. ERP product companies and system integrators can white-label our platform, use our APIs, and leverage our implementation expertise to enhance their own e-invoice offerings. Partners receive dedicated technical support, revenue sharing, and joint go-to-market opportunities.',
  'partnership', 5, true
),
(
  'How does token reservation work?',
  'Token reservation allows businesses to secure their place in SCAISYS implementation queue early, at preferential rates. When you reserve a token, you lock in current pricing and get priority scheduling. Tokens are valid for 12 months and can be redeemed once you are ready to begin implementation. This is ideal for companies planning ahead for regulatory compliance deadlines.',
  'token', 6, true
),
(
  'How do channel partners submit leads?',
  'Registered channel partners can log into their dedicated dashboard and submit lead details including the prospect company name, contact information, trade license number, and project requirements. The system automatically validates leads against existing records to prevent duplicates.',
  'partnership', 7, true
),
(
  'How are duplicate leads validated?',
  'SCAISYS uses the Trade License Number as a unique identifier for each business entity. When a channel partner submits a lead, the system checks if that trade license number already exists in the database. If a duplicate is detected, the partner receives an immediate notification: "This lead already exists in the system." This ensures fair lead attribution and prevents conflicts.',
  'partnership', 8, true
),
(
  'What compliance standards does SCAISYS support?',
  'SCAISYS supports all major e-invoicing compliance standards including ZATCA (Saudi Arabia Phase 1 & 2), UAE FTA e-invoicing requirements, PEPPOL (Europe/global), UBL 2.1, XML-based formats, and more. Our platform is updated automatically as regulations evolve, ensuring continuous compliance without manual intervention.',
  'compliance', 9, true
);

INSERT INTO knowledge_resources (title, description, category, url, is_published, published_at) VALUES
(
  'UAE FTA E-Invoice Framework 2025',
  'Complete guide to the UAE Federal Tax Authority e-invoicing mandate including timelines, technical requirements, and compliance checklist.',
  'regulations',
  'https://tax.gov.ae',
  true,
  now()
),
(
  'E-Invoice Implementation Checklist',
  'Step-by-step checklist for businesses preparing for e-invoice implementation, covering technical, legal, and operational requirements.',
  'resources',
  '',
  true,
  now()
),
(
  'SCAISYS Platform Release: AI-Powered Compliance Engine v2.0',
  'We are excited to announce the release of our enhanced AI compliance engine that reduces validation errors by 85% and speeds up invoice processing 3x.',
  'announcements',
  '',
  true,
  now()
),
(
  'Gulf Region E-Invoice Mandates: What You Need to Know in 2025',
  'Comprehensive overview of e-invoicing mandates across GCC countries including Saudi Arabia, UAE, and upcoming requirements in Bahrain and Qatar.',
  'news',
  '',
  true,
  now()
);
