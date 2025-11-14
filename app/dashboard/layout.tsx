'use client'

import { useEffect, useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'

async function signOut() {
  const supabase = createClient()
  await supabase.auth.signOut()
  window.location.href = '/auth/login'
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [loading, setLoading] = useState(true)
  const [authenticated, setAuthenticated] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (!user) {
        router.push('/auth/login')
        return
      }
      
      setAuthenticated(true)
      setLoading(false)
    }
    
    checkAuth()
  }, [router, supabase.auth])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  if (!authenticated) {
    return null
  }

  return (
    <div className="min-h-screen bg-gray-900">
      <nav className="bg-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <Link href="/dashboard" className="flex items-center px-4 text-green font-semibold">
                Dashboard
              </Link>
              <Link href="/" className="flex items-center px-4 text-gray-300 hover:text-white">
                View Site
              </Link>
              <Link href="/dashboard/profile" className="flex items-center px-4 text-gray-300 hover:text-white">
                Profile
              </Link>
              <Link href="/dashboard/projects" className="flex items-center px-4 text-gray-300 hover:text-white">
                Projects
              </Link>
              <Link href="/dashboard/skills" className="flex items-center px-4 text-gray-300 hover:text-white">
                Skills
              </Link>
              <Link href="/dashboard/social-links" className="flex items-center px-4 text-gray-300 hover:text-white">
                Social Links
              </Link>
            </div>
            <div className="flex items-center">
              <button
                onClick={signOut}
                className="px-4 py-2 text-gray-300 hover:text-white"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      <main className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  )
}
