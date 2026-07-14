import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://xaujzekwfyeeokbletgi.supabase.co';
const supabaseKey = 'sb_publishable_CThjxSDQLmNl8mEG89CQig_7xrYaVBV';

export const supabase = createClient(supabaseUrl, supabaseKey);
