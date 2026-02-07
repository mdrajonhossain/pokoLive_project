import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || "https://icawfpjtylfjtgwoasgx.supabase.co"
const supabaseKey = process.env.REACT_APP_SUPABASE_ANON_KEY || process.env.REACT_APP_SUPABASE_PUBLISHABLE_DEFAULT_KEY || "sb_publishable_dXjq7Kn_ZMHbjvL3Lz01vQ_FsxlYEUD"

export const supabase = createClient(supabaseUrl, supabaseKey)