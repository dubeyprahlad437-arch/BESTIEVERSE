import { createClient } from '@supabase/supabase-js';

const url = import.meta.env.VITE_SUPABASE_URL;
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = url && anonKey ? createClient(url, anonKey) : null;

// Supabase is optional in the first frontend build.
// Add your project URL and anon/public key to .env.local when ready.
// NEVER put a Supabase service_role key in frontend code.