-- Phase 2: Traffic & Growth Schema Update
-- Run this script in your Supabase SQL Editor

-- 1. Create Posts Table for Blog
CREATE TABLE IF NOT EXISTS posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT NOT NULL,
  image TEXT,
  status TEXT DEFAULT 'published',
  views INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fix RLS for posts table (if accidentally enabled)
ALTER TABLE posts DISABLE ROW LEVEL SECURITY;
GRANT ALL ON posts TO anon;
GRANT ALL ON posts TO authenticated;

-- 2. Create Subscribers Table for Newsletter
CREATE TABLE IF NOT EXISTS subscribers (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Fix RLS for subscribers table
ALTER TABLE subscribers DISABLE ROW LEVEL SECURITY;
GRANT ALL ON subscribers TO anon;
GRANT ALL ON subscribers TO authenticated;

-- 3. Function to safely increment post views
CREATE OR REPLACE FUNCTION increment_post_views(post_id UUID)
RETURNS void AS $$
BEGIN
  UPDATE posts
  SET views = views + 1
  WHERE id = post_id;
END;
$$ LANGUAGE plpgsql;
