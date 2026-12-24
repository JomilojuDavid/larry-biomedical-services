CREATE TABLE public.service_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  organization_name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  facility_type text NOT NULL,
  equipment_category text NOT NULL,
  equipment_name_model text,
  service_required text NOT NULL,
  issue_description text NOT NULL,
  preferred_contact_method text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE public.service_requests ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.service_requests FROM anon, authenticated;
CREATE INDEX service_requests_created_at_idx ON public.service_requests (created_at DESC);