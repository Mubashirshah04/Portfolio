-- =====================================================================
-- Shah Insights - Software & Apps Directory Database Setup
-- Run this in Supabase > SQL Editor
-- =====================================================================

-- 1. Create Profiles Table (if not exists)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  email TEXT,
  role TEXT DEFAULT 'user' CHECK (role IN ('admin', 'user')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Trigger function to auto-create profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, email, role)
  VALUES (NEW.id, NEW.email, 'user')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 3. Bind trigger to auth.users
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 4. Create Apps Directory Table
CREATE TABLE IF NOT EXISTS public.apps (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  app_type TEXT NOT NULL CHECK (app_type IN ('app', 'game', 'software')),
  platform TEXT NOT NULL CHECK (platform IN ('windows', 'android', 'mac', 'ios')),
  license TEXT DEFAULT 'Freeware',
  version TEXT NOT NULL,
  developer TEXT NOT NULL,
  developer_slug TEXT NOT NULL,
  file_size TEXT NOT NULL,
  download_url TEXT NOT NULL,
  official_website TEXT,
  icon_url TEXT,
  screenshots TEXT[] DEFAULT '{}',
  changelog TEXT,
  description TEXT NOT NULL, -- Detailed review markdown
  excerpt TEXT,
  tags TEXT[] DEFAULT '{}',
  alternative_slugs TEXT[] DEFAULT '{}',
  rating NUMERIC DEFAULT 5.0,
  downloads_count INTEGER DEFAULT 0,
  status TEXT DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'trash')),
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  published_at TIMESTAMPTZ
);

-- 5. Create App Versions Table (History)
CREATE TABLE IF NOT EXISTS public.app_versions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  app_id UUID REFERENCES public.apps(id) ON DELETE CASCADE NOT NULL,
  version TEXT NOT NULL,
  download_url TEXT NOT NULL,
  file_size TEXT,
  changelog TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 6. Optimizing Indexes
CREATE INDEX IF NOT EXISTS idx_apps_slug ON public.apps(slug);
CREATE INDEX IF NOT EXISTS idx_apps_platform ON public.apps(platform);
CREATE INDEX IF NOT EXISTS idx_apps_app_type ON public.apps(app_type);
CREATE INDEX IF NOT EXISTS idx_apps_status ON public.apps(status);
CREATE INDEX IF NOT EXISTS idx_app_versions_app_id ON public.app_versions(app_id);

-- 7. Enable Row Level Security (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.apps ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.app_versions ENABLE ROW LEVEL SECURITY;

-- 8. Profiles Policies
DROP POLICY IF EXISTS "Public profiles are viewable" ON public.profiles;
CREATE POLICY "Public profiles are viewable" ON public.profiles 
  FOR SELECT USING (true);

DROP POLICY IF EXISTS "Users can update own profile" ON public.profiles;
CREATE POLICY "Users can update own profile" ON public.profiles 
  FOR UPDATE USING (auth.uid() = id);

-- 9. Apps Policies
DROP POLICY IF EXISTS "Published apps are viewable by everyone" ON public.apps;
CREATE POLICY "Published apps are viewable by everyone" ON public.apps
  FOR SELECT USING (status = 'published');

DROP POLICY IF EXISTS "Admins can manage apps" ON public.apps;
CREATE POLICY "Admins can manage apps" ON public.apps
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- 10. App Versions Policies
DROP POLICY IF EXISTS "App versions are viewable by everyone" ON public.app_versions;
CREATE POLICY "App versions are viewable by everyone" ON public.app_versions
  FOR SELECT USING (
    EXISTS (
      SELECT 1 FROM public.apps WHERE apps.id = app_versions.app_id AND apps.status = 'published'
    )
  );

DROP POLICY IF EXISTS "Admins can manage app versions" ON public.app_versions;
CREATE POLICY "Admins can manage app versions" ON public.app_versions
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- =====================================================================
-- ADMIN USER CONFIGURATION:
-- After registering an account via the Sign Up form in your website,
-- find your email below and update your account to 'admin':
--
-- UPDATE public.profiles SET role = 'admin' WHERE email = 'YOUR_EMAIL_HERE';
-- =====================================================================
