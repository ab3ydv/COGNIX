-- Just a quick script to get the courses table up and running
-- Run this in your Supabase SQL editor

CREATE TABLE IF NOT EXISTS courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  progress INTEGER NOT NULL DEFAULT 0,
  icon_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seeding some mock data so the dashboard isn't empty on first load
INSERT INTO courses (title, progress, icon_name) VALUES
('Advanced React Patterns', 75, 'Code2'),
('Fullstack Architecture', 42, 'Layers'),
('Creative Motion Design', 90, 'Sparkles'),
('Database Optimization', 15, 'Database');
