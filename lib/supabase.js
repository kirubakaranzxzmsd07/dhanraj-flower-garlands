import { createClient } from '@supabase/supabase-js'

// Used by the admin page only. Null until .env.local has the keys (see README).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

export const supabase = url && key ? createClient(url, key) : null
