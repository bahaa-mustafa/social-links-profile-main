'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { Skill } from '@/types'

export default function SkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    fetchSkills()
  }, [])

  const fetchSkills = async () => {
    try {
      const res = await fetch('/api/skills')
      if (res.ok) {
        const data = await res.json()
        setSkills(data)
      }
    } catch (err) {
      console.error('Failed to fetch skills:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this skill?')) return

    setDeleting(id)
    try {
      const res = await fetch(`/api/skills/${id}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        setSkills(prev => prev.filter(s => s.id !== id))
      }
    } catch (err) {
      console.error('Failed to delete skill:', err)
    } finally {
      setDeleting(null)
    }
  }

  const skillsByCategory = skills.reduce((acc, skill) => {
    const category = skill.category || 'other'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold">Skills Management</h1>
        <Link
          href="/dashboard/skills/new"
          className="bg-green text-gray-900 font-semibold py-2 px-4 rounded-lg hover:bg-green/80 transition-colors"
        >
          Add New Skill
        </Link>
      </div>

      {skills.length === 0 ? (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-400 mb-4">No skills yet.</p>
          <Link
            href="/dashboard/skills/new"
            className="text-green hover:underline"
          >
            Add your first skill
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
            <div key={category} className="bg-gray-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4 capitalize">{category}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categorySkills.map((skill) => (
                  <div key={skill.id} className="bg-gray-700 rounded-lg p-4 flex justify-between items-center">
                    <span>{skill.name}</span>
                    <button
                      onClick={() => handleDelete(skill.id)}
                      disabled={deleting === skill.id}
                      className="text-red-400 hover:text-red-300 text-sm disabled:opacity-50"
                    >
                      {deleting === skill.id ? 'Deleting...' : 'Delete'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

