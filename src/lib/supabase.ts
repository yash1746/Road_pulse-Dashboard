// src/lib/supabase.ts
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://xqhqyfmuytyhiqtggwsc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_mpZgh9p5ibiY0lyOrI21ng_YK7shZJg';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

