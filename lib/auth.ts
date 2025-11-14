import { createClient } from './supabase/server'
import { redirect } from 'next/navigation'

export async function getUser() {
  try {
    const supabase = await createClient()
    
    // First try to get session (reads from cookies)
    const { data: { session } } = await supabase.auth.getSession()
    
    if (session?.user) {
      return session.user
    }
    
    // If no session, try to get user (this will try to refresh)
    const { data: { user }, error } = await supabase.auth.getUser()
    
    if (error || !user) {
      return null
    }
    
    return user
  } catch (error) {
    return null
  }
}

export async function requireAuth() {
  const user = await getUser()
  
  if (!user) {
    redirect('/auth/login')
  }
  
  return user
}

