import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://fykyigsdykkhnnavlpws.supabase.co'
const supabaseAnonKey = 'sb_publishable_Le3qzSqSA8aw_dqugtgUjQ_T6W5u_Q7'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)