-- Supabase schema for Premium Habit Tracker

-- enable uuid generation function if not already available
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- users table (managed by Supabase Auth, optional profile extension)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text UNIQUE,
  first_name text,
  last_name text,
  premium boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc', now())
);

-- habits table
CREATE TABLE IF NOT EXISTS habits (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  category text NOT NULL,
  frequency text NOT NULL,
  streak integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc', now())
);

-- goals table
CREATE TABLE IF NOT EXISTS goals (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  category text NOT NULL,
  progress integer DEFAULT 0,
  due_date date,
  is_active boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT timezone('utc', now())
);

-- journal_entries table
CREATE TABLE IF NOT EXISTS journal_entries (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  content text NOT NULL,
  mood text,
  created_at timestamp with time zone DEFAULT timezone('utc', now())
);

-- achievements table
CREATE TABLE IF NOT EXISTS achievements (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  title text NOT NULL,
  description text NOT NULL,
  reward text NOT NULL,
  earned_at timestamp with time zone DEFAULT timezone('utc', now())
);
