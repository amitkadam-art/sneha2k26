-- Sneha 2K26 Database Setup
-- Run this SQL in your Supabase SQL Editor

-- 1. CREATE REGISTRATIONS TABLE
CREATE TABLE registrations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users ON DELETE CASCADE,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  event VARCHAR(100) NOT NULL,
  phone VARCHAR(20),
  notes TEXT,
  registered_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 2. CREATE EVENTS TABLE
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(50),
  date DATE,
  time TIME,
  location VARCHAR(255),
  max_capacity INTEGER,
  current_registrations INTEGER DEFAULT 0,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 3. CREATE USERS PROFILE TABLE
CREATE TABLE user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users ON DELETE CASCADE,
  display_name VARCHAR(255),
  avatar_url VARCHAR(500),
  bio TEXT,
  phone VARCHAR(20),
  date_of_birth DATE,
  college VARCHAR(255),
  branch VARCHAR(100),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 4. CREATE ANNOUNCEMENTS TABLE
CREATE TABLE announcements (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  priority VARCHAR(50) DEFAULT 'normal',
  published_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- 5. ENABLE ROW LEVEL SECURITY
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE announcements ENABLE ROW LEVEL SECURITY;

-- 6. CREATE RLS POLICIES FOR REGISTRATIONS
-- Allow users to see their own registrations
CREATE POLICY "Users see own registrations" ON registrations
FOR SELECT USING (auth.uid() = user_id);

-- Allow users to insert registrations
CREATE POLICY "Users can register" ON registrations
FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own registrations
CREATE POLICY "Users can update own registrations" ON registrations
FOR UPDATE USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);

-- Allow users to delete their own registrations
CREATE POLICY "Users can delete own registrations" ON registrations
FOR DELETE USING (auth.uid() = user_id);

-- Allow public to insert (for anonymous registrations)
CREATE POLICY "Allow public registrations" ON registrations
FOR INSERT WITH CHECK (true);

-- Allow public to see all registrations
CREATE POLICY "Allow public view registrations" ON registrations
FOR SELECT USING (true);

-- 7. CREATE RLS POLICIES FOR EVENTS
-- Allow public to view events
CREATE POLICY "Everyone can view events" ON events
FOR SELECT USING (true);

-- Allow admins only to insert events (you'll manage this manually)
-- CREATE POLICY "Only admins can insert events" ON events
-- FOR INSERT WITH CHECK (auth.jwt() ->> 'role' = 'admin');

-- 8. CREATE RLS POLICIES FOR USER PROFILES
-- Allow users to see their own profile
CREATE POLICY "Users see own profile" ON user_profiles
FOR SELECT USING (auth.uid() = id);

-- Allow users to update their own profile
CREATE POLICY "Users can update own profile" ON user_profiles
FOR UPDATE USING (auth.uid() = id) WITH CHECK (auth.uid() = id);

-- Allow users to insert their own profile
CREATE POLICY "Users can insert own profile" ON user_profiles
FOR INSERT WITH CHECK (auth.uid() = id);

-- 9. CREATE RLS POLICIES FOR ANNOUNCEMENTS
-- Allow public to view announcements
CREATE POLICY "Everyone can view announcements" ON announcements
FOR SELECT USING (true);

-- 10. CREATE INDEXES FOR BETTER PERFORMANCE
CREATE INDEX idx_registrations_user_id ON registrations(user_id);
CREATE INDEX idx_registrations_event ON registrations(event);
CREATE INDEX idx_registrations_email ON registrations(email);
CREATE INDEX idx_events_category ON events(category);
CREATE INDEX idx_announcements_published ON announcements(published_at);
CREATE INDEX idx_user_profiles_created ON user_profiles(created_at);

-- 11. INSERT SAMPLE EVENTS
INSERT INTO events (name, description, category, max_capacity, status) VALUES
  ('Web Development Workshop', 'Learn modern web development with React and TypeScript', 'Technical', 50, 'active'),
  ('AI & Machine Learning', 'Introduction to ML algorithms and applications', 'Technical', 40, 'active'),
  ('Cultural Night', 'Celebrate diverse cultures with performances and exhibitions', 'Cultural', 200, 'active'),
  ('Hackathon', '24-hour coding competition', 'Technical', 100, 'active'),
  ('Sports Tournament', 'Inter-college sports competition', 'Sports', 150, 'active');

-- 12. INSERT SAMPLE ANNOUNCEMENTS
INSERT INTO announcements (title, content, priority) VALUES
  ('Welcome to Sneha 2K26', 'Welcome to our annual tech and cultural festival!', 'high'),
  ('Registration Now Open', 'Register for events now. Hurry, limited seats available!', 'high'),
  ('Event Guidelines', 'Please read the guidelines before attending events.', 'normal');

-- Done! Your Supabase database is ready.
