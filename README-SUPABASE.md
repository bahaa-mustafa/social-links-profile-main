# Supabase Setup Instructions

## 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Wait for the database to be set up

## 2. Run SQL Schema

1. Go to SQL Editor in your Supabase dashboard
2. Copy and paste the contents of `supabase/schema.sql`
3. Run the SQL to create all tables and policies

## 3. Create Storage Bucket

1. Go to Storage in your Supabase dashboard
2. Create a new bucket named `avatars` (public)
3. Create another bucket named `project-images` (public)
4. (Optional) Create a bucket named `skill-icons` (public)

## 4. Storage Policies

Run these SQL commands to allow public access to storage:

```sql
-- Allow public access to avatars
CREATE POLICY "Public Access" ON storage.objects
FOR SELECT USING (bucket_id = 'avatars');

CREATE POLICY "Authenticated users can upload avatars" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'avatars' AND auth.role() = 'authenticated');

-- Allow public access to project images
CREATE POLICY "Public Access" ON storage.objects
FOR SELECT USING (bucket_id = 'project-images');

CREATE POLICY "Authenticated users can upload project images" ON storage.objects
FOR INSERT WITH CHECK (bucket_id = 'project-images' AND auth.role() = 'authenticated');
```

## 5. Environment Variables

1. Go to Settings > API in your Supabase dashboard
2. Copy your Project URL and anon key
3. Create a `.env.local` file in the root directory:

```
NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

## 6. Authentication Setup

1. Go to Authentication > Providers in Supabase
2. Enable Email provider (or any provider you prefer)
3. Configure email templates if needed

