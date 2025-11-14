'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import type { SocialLink } from '@/types'

export default function SocialLinksPage() {
  const [links, setLinks] = useState<SocialLink[]>([])
  const [loading, setLoading] = useState(true)
  const [deleting, setDeleting] = useState<string | null>(null)

  useEffect(() => {
    fetchLinks()
  }, [])

  const fetchLinks = async () => {
    try {
      const res = await fetch('/api/social-links')
      if (res.ok) {
        const data = await res.json()
        setLinks(data)
      }
    } catch (err) {
      console.error('Failed to fetch social links:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this link?')) return

    setDeleting(id)
    try {
      const res = await fetch(`/api/social-links/${id}`, {
        method: 'DELETE',
      })

      if (res.ok) {
        setLinks(prev => prev.filter(l => l.id !== id))
      }
    } catch (err) {
      console.error('Failed to delete link:', err)
    } finally {
      setDeleting(null)
    }
  }

  if (loading) {
    return <div className="text-center py-8">Loading...</div>
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold">Social Links Management</h1>
        <Link
          href="/dashboard/social-links/new"
          className="bg-green text-gray-900 font-semibold py-2 px-4 rounded-lg hover:bg-green/80 transition-colors"
        >
          Add New Link
        </Link>
      </div>

      {links.length === 0 ? (
        <div className="bg-gray-800 rounded-lg p-8 text-center">
          <p className="text-gray-400 mb-4">No social links yet.</p>
          <Link
            href="/dashboard/social-links/new"
            className="text-green hover:underline"
          >
            Add your first social link
          </Link>
        </div>
      ) : (
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="space-y-4">
            {links
              .sort((a, b) => a.display_order - b.display_order)
              .map((link) => (
                <div key={link.id} className="bg-gray-700 rounded-lg p-4 flex justify-between items-center">
                  <div>
                    <h3 className="font-semibold">{link.platform}</h3>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-green hover:underline text-sm"
                    >
                      {link.url}
                    </a>
                  </div>
                  <button
                    onClick={() => handleDelete(link.id)}
                    disabled={deleting === link.id}
                    className="text-red-400 hover:text-red-300 text-sm disabled:opacity-50"
                  >
                    {deleting === link.id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  )
}

