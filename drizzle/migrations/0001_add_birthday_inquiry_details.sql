ALTER TABLE public.inquiries
  ADD COLUMN preferred_date date,
  ADD COLUMN child_age integer,
  ADD COLUMN participant_count integer,
  ADD COLUMN activity_preferences text;