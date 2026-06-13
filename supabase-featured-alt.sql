-- =============================================
-- Featured Image Alt Text Column Setup
-- Run this SQL in your Supabase Dashboard > SQL Editor
-- =============================================

ALTER TABLE public.posts ADD COLUMN IF NOT EXISTS featured_image_alt TEXT;
