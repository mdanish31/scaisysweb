/*
  # Update faqs category constraint to include new categories
*/
ALTER TABLE faqs DROP CONSTRAINT IF EXISTS faqs_category_check;

ALTER TABLE faqs ADD CONSTRAINT faqs_category_check
  CHECK (category = ANY (ARRAY[
    'general'::text,
    'General'::text,
    'implementation'::text,
    'Implementation'::text,
    'erp'::text,
    'Technical'::text,
    'partnership'::text,
    'token'::text,
    'compliance'::text,
    'Compliance'::text,
    'Security'::text,
    'Industry'::text
  ]));
