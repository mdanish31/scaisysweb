/*
  # Update knowledge_resources category constraint

  Expands the allowed category values to support all Knowledge Hub tabs:
  - regulation (existing)
  - E-Invoice Insights (new)
  - Industry Updates (new)
  - ERP Resources (new)
  - AI Automation (new)
  - general (existing alias for resources)
  - resources (existing)
  - news (existing)
  - announcements (existing)
*/

ALTER TABLE knowledge_resources
  DROP CONSTRAINT IF EXISTS knowledge_resources_category_check;

ALTER TABLE knowledge_resources
  ADD CONSTRAINT knowledge_resources_category_check
  CHECK (category = ANY (ARRAY[
    'regulations'::text,
    'regulation'::text,
    'resources'::text,
    'news'::text,
    'announcements'::text,
    'general'::text,
    'E-Invoice Insights'::text,
    'Industry Updates'::text,
    'ERP Resources'::text,
    'AI Automation'::text
  ]));
