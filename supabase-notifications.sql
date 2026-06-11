-- =============================================
-- Trending Topics Notification System Setup
-- Run this SQL in your Supabase Dashboard > SQL Editor
-- =============================================

-- 1. Create table for notifications
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT DEFAULT 'info', -- 'info', 'warning', 'trend'
  link TEXT,
  read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Create table to log seen trends so we don't alert twice
CREATE TABLE IF NOT EXISTS public.seen_trends (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT UNIQUE NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. Enable RLS on both tables
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.seen_trends ENABLE ROW LEVEL SECURITY;

-- 4. Create policies safely (only if they do not exist) without using DROP keywords
DO $$ 
BEGIN
  -- Public read policy on notifications
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'notifications' AND policyname = 'Allow public read on notifications'
  ) THEN
    CREATE POLICY "Allow public read on notifications" ON public.notifications 
      FOR SELECT USING (true);
  END IF;

  -- Admin access policy on notifications
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'notifications' AND policyname = 'Allow admin all on notifications'
  ) THEN
    CREATE POLICY "Allow admin all on notifications" ON public.notifications 
      FOR ALL USING (true);
  END IF;

  -- Public read policy on seen_trends
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'seen_trends' AND policyname = 'Allow public read on seen_trends'
  ) THEN
    CREATE POLICY "Allow public read on seen_trends" ON public.seen_trends 
      FOR SELECT USING (true);
  END IF;

  -- Admin access policy on seen_trends
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'seen_trends' AND policyname = 'Allow admin all on seen_trends'
  ) THEN
    CREATE POLICY "Allow admin all on seen_trends" ON public.seen_trends 
      FOR ALL USING (true);
  END IF;
END $$;
