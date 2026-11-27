import { createClient } from '@supabase/supabase-js';

// Environment variables or fallback demo credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://mock-supabase.rentandreturns.internal';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'mock-anon-key-rent-and-returns';

export const isSupabaseConfigured = Boolean(
  import.meta.env.VITE_SUPABASE_URL && 
  import.meta.env.VITE_SUPABASE_ANON_KEY &&
  !import.meta.env.VITE_SUPABASE_URL.includes('mock')
);

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
