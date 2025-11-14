-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  location VARCHAR(255),
  bio TEXT,
  avatar_url TEXT,
  title VARCHAR(255),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  description TEXT,
  image_url TEXT,
  project_url TEXT,
  github_url TEXT,
  tech_stack TEXT[],
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  category VARCHAR(50) CHECK (category IN ('frontend', 'backend', 'tools', 'other')),
  icon_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Social links table
CREATE TABLE IF NOT EXISTS social_links (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  platform VARCHAR(255) NOT NULL,
  url TEXT NOT NULL,
  icon TEXT,
  display_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = TIMEZONE('utc'::text, NOW());
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_projects_updated_at BEFORE UPDATE ON projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Row Level Security (RLS)
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE social_links ENABLE ROW LEVEL SECURITY;

-- Policies for profiles (public read, authenticated write)
CREATE POLICY "Profiles are viewable by everyone" ON profiles
    FOR SELECT USING (true);

CREATE POLICY "Profiles can be updated by authenticated users" ON profiles
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Profiles can be inserted by authenticated users" ON profiles
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Policies for projects (public read, authenticated write)
CREATE POLICY "Projects are viewable by everyone" ON projects
    FOR SELECT USING (true);

CREATE POLICY "Projects can be updated by authenticated users" ON projects
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Projects can be inserted by authenticated users" ON projects
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Projects can be deleted by authenticated users" ON projects
    FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for skills (public read, authenticated write)
CREATE POLICY "Skills are viewable by everyone" ON skills
    FOR SELECT USING (true);

CREATE POLICY "Skills can be updated by authenticated users" ON skills
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Skills can be inserted by authenticated users" ON skills
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Skills can be deleted by authenticated users" ON skills
    FOR DELETE USING (auth.role() = 'authenticated');

-- Policies for social_links (public read, authenticated write)
CREATE POLICY "Social links are viewable by everyone" ON social_links
    FOR SELECT USING (true);

CREATE POLICY "Social links can be updated by authenticated users" ON social_links
    FOR UPDATE USING (auth.role() = 'authenticated');

CREATE POLICY "Social links can be inserted by authenticated users" ON social_links
    FOR INSERT WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Social links can be deleted by authenticated users" ON social_links
    FOR DELETE USING (auth.role() = 'authenticated');

