-- Create blog_posts table
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  excerpt TEXT NOT NULL,
  content TEXT NOT NULL,
  featured_image TEXT,
  published_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;

-- Allow anyone to read blog posts (public blog)
CREATE POLICY "Allow public read access" ON public.blog_posts 
  FOR SELECT USING (true);

-- Allow anyone to insert (protected by password in app)
CREATE POLICY "Allow insert" ON public.blog_posts 
  FOR INSERT WITH CHECK (true);

-- Allow anyone to update (protected by password in app)
CREATE POLICY "Allow update" ON public.blog_posts 
  FOR UPDATE USING (true);

-- Allow anyone to delete (protected by password in app)
CREATE POLICY "Allow delete" ON public.blog_posts 
  FOR DELETE USING (true);
