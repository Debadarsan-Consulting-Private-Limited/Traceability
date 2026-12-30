BEGIN;

ALTER TABLE public.process_images
  ADD COLUMN IF NOT EXISTS profile_latitude numeric,
  ADD COLUMN IF NOT EXISTS profile_longitude numeric,
  ADD COLUMN IF NOT EXISTS profile_location text;

UPDATE public.process_images AS images
SET profile_latitude = users.latitude,
    profile_longitude = users.longitude,
    profile_location = COALESCE(
      NULLIF(users.profile_location, ''),
      NULLIF(concat_ws(', ', users.village_area, users.district, users.state), '')
    )
FROM public.users
WHERE users.user_id = images.user_id
  AND images.profile_latitude IS NULL
  AND images.profile_longitude IS NULL
  AND images.profile_location IS NULL;

COMMIT;
