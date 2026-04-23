import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://lmaszxfyikzqghmrsqzk.supabase.co'
const supabaseKey = 'sb_publishable_BP6nE5vUeS3ofIEVoMtYTQ_FdaFZrBG'

export const supabase = createClient(supabaseUrl, supabaseKey)