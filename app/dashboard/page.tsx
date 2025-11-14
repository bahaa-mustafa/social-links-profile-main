'use client'

import { useState, useEffect } from 'react'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function DashboardPage() {
  const [stats, setStats] = useState({
    hasProfile: false,
    projectsCount: 0,
    skillsCount: 0,
    socialLinksCount: 0,
  })
  const [loading, setLoading] = useState(true)
  const supabase = createClient()

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [profile, projects, skills, socialLinks] = await Promise.all([
          supabase.from('profiles').select('id', { count: 'exact' }),
          supabase.from('projects').select('id', { count: 'exact' }),
          supabase.from('skills').select('id', { count: 'exact' }),
          supabase.from('social_links').select('id', { count: 'exact' }),
        ])

        setStats({
          hasProfile: (profile.count || 0) > 0,
          projectsCount: projects.count || 0,
          skillsCount: skills.count || 0,
          socialLinksCount: socialLinks.count || 0,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [supabase])

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="text-white">Loading...</div>
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-3xl font-semibold mb-8">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Profile</h3>
          <p className="text-3xl font-bold text-green mb-2">{stats.hasProfile ? '✓' : '✗'}</p>
          <Link href="/dashboard/profile" className="text-green hover:underline text-sm">
            {stats.hasProfile ? 'Edit Profile' : 'Create Profile'}
          </Link>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Projects</h3>
          <p className="text-3xl font-bold text-green mb-2">{stats.projectsCount}</p>
          <Link href="/dashboard/projects" className="text-green hover:underline text-sm">
            Manage Projects
          </Link>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Skills</h3>
          <p className="text-3xl font-bold text-green mb-2">{stats.skillsCount}</p>
          <Link href="/dashboard/skills" className="text-green hover:underline text-sm">
            Manage Skills
          </Link>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-2">Social Links</h3>
          <p className="text-3xl font-bold text-green mb-2">{stats.socialLinksCount}</p>
          <Link href="/dashboard/social-links" className="text-green hover:underline text-sm">
            Manage Links
          </Link>
        </div>
      </div>

      <div className="bg-gray-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            href="/dashboard/projects/new"
            className="bg-green text-gray-900 font-semibold py-2 px-4 rounded-lg hover:bg-green/80 transition-colors text-center"
          >
            Add New Project
          </Link>
          <Link
            href="/dashboard/skills/new"
            className="bg-green text-gray-900 font-semibold py-2 px-4 rounded-lg hover:bg-green/80 transition-colors text-center"
          >
            Add New Skill
          </Link>
        </div>
      </div>
    </div>
  )
}

