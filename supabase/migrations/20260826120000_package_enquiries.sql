-- Enquiries submitted from /contact, including the package and tier the visitor
-- arrived from. package_slug and tier_id are nullable so a general enquiry, or an
-- enquiry about a vertical with no tier chosen yet, is still accepted.
CREATE TABLE public.package_enquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  company TEXT,
  package_slug TEXT,
  tier_id TEXT,
  message TEXT
);
ALTER TABLE public.package_enquiries ENABLE ROW LEVEL SECURITY;

-- Anonymous visitors may submit, with the same length guards used on newsletter signup.
CREATE POLICY "Anyone can submit an enquiry" ON public.package_enquiries FOR INSERT WITH CHECK (
  name IS NOT NULL AND length(name) > 0 AND length(name) <= 120
  AND email IS NOT NULL AND length(email) > 0 AND length(email) <= 255
  AND (phone IS NULL OR length(phone) <= 40)
  AND (company IS NULL OR length(company) <= 160)
  AND (package_slug IS NULL OR length(package_slug) <= 64)
  AND (tier_id IS NULL OR length(tier_id) <= 64)
  AND (message IS NULL OR length(message) <= 4000)
);

-- Enquiries are readable by admins only.
CREATE POLICY "Admins can view enquiries" ON public.package_enquiries FOR SELECT USING (public.has_role(auth.uid(), 'admin'));

CREATE INDEX package_enquiries_created_at_idx ON public.package_enquiries (created_at DESC);
