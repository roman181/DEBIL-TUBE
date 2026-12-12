import { createClient } from '@supabase/supabase-js'

const viteEnv = typeof import.meta !== 'undefined'
  ? (import.meta as { env?: Record<string, string | undefined> }).env
  : undefined

export const supabase = createClient(
  viteEnv?.VITE_SUPABASE_URL || 'https://pgukcvgypvjwtibzlvhr.supabase.co',
  viteEnv?.VITE_SUPABASE_ANON_KEY ||
    'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBndWtjdmd5cHZqd3RpYnpsdmhyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MTI0NTIzODQsImV4cCI6MjAyODAyODM4NH0.zoxse4Kay_svHlQOiAINZm1lPIFPJMZAY8RKZUDSQrs',
)
