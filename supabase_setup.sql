-- SQL Setup for SD Negeri Tempurejo 1
-- Paste this into the Supabase SQL Editor

-- 1. Create a table for profiles to store extra data
CREATE TABLE public.profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  nis TEXT UNIQUE NOT NULL,
  display_name TEXT,
  role TEXT CHECK (role IN ('siswa', 'admin', 'guru_kantin', 'umum')),
  grade INTEGER CHECK (grade >= 1 AND grade <= 6),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Enable Row Level Security
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- 3. Create policies
-- Everyone can read profiles
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles
  FOR SELECT USING (true);

-- Users can update their own profile
CREATE POLICY "Users can update their own profiles." ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

-- 4. Create a function to handle new user signups
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, nis, display_name, role, grade)
  VALUES (
    new.id,
    COALESCE(new.raw_user_meta_data->>'nis', 'ID-' || substring(new.id::text, 1, 8)),
    COALESCE(new.raw_user_meta_data->>'display_name', new.email),
    COALESCE(new.raw_user_meta_data->>'role', 'umum'),
    (new.raw_user_meta_data->>'grade')::integer
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- 5. Create a trigger to run the function on every signup
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();
