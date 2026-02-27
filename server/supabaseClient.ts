import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

if (!supabaseUrl || !supabaseAnonKey) {
    console.error('? 缺少 SUPABASE_URL 或 SUPABASE_ANON_KEY 环境变量');
    process.exit(1);
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
