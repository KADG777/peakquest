-- 峰迹 PeakQuest - Supabase 数据库建表 SQL
-- 请在 Supabase Dashboard → SQL Editor 中执行此脚本

-- 山峰主表
CREATE TABLE IF NOT EXISTS mountains (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  english_name TEXT,
  altitude INTEGER NOT NULL,
  province TEXT NOT NULL,
  lat DOUBLE PRECISION,
  lng DOUBLE PRECISION,
  image_url TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 景点表
CREATE TABLE IF NOT EXISTS attractions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mountain_id UUID REFERENCES mountains(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  english_name TEXT,
  image_url TEXT,
  description TEXT,
  color TEXT
);

-- 用户表
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  nickname TEXT NOT NULL,
  avatar_url TEXT,
  bio TEXT,
  wechat TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 签到记录表
CREATE TABLE IF NOT EXISTS checkins (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  mountain_id UUID REFERENCES mountains(id),
  checked_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(user_id, mountain_id)
);

-- 意见反馈表
CREATE TABLE IF NOT EXISTS feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id),
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 开启 RLS (Row Level Security) 但设置为公开访问（开发阶段）
ALTER TABLE mountains ENABLE ROW LEVEL SECURITY;
ALTER TABLE attractions ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- 公开读写策略（开发阶段，生产环境应限制）
CREATE POLICY "Allow all" ON mountains FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON attractions FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON users FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON checkins FOR ALL USING (true) WITH CHECK (true);
CREATE POLICY "Allow all" ON feedback FOR ALL USING (true) WITH CHECK (true);
