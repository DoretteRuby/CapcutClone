import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://nbzrzerntaehgqkkogcp.supabase.co';
const supabaseAnonKey = 'sb_publishable_DFwnobItc1_uhE4dqpKTHA_xQP4JtJ_';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});