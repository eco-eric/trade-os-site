ALTER TABLE public.applications
  ADD COLUMN IF NOT EXISTS truck_count text,
  ADD COLUMN IF NOT EXISTS field_tech_count text,
  ADD COLUMN IF NOT EXISTS office_staff text,
  ADD COLUMN IF NOT EXISTS marketing_spend text,
  ADD COLUMN IF NOT EXISTS current_tools jsonb;