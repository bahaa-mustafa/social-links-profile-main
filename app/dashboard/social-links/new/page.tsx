'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

export default function NewSocialLinkPage() {
  const router = useRouter()
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    platform: '',
    url: '',
    icon: '',
    display_order: 0,
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError(null)

    try {
      const res = await fetch('/api/social-links', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        router.push('/dashboard/social-links')
      } else {
        const data = await res.json()
        setError(data.error || 'Failed to create social link')
        setSaving(false)
      }
    } catch (err: any) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <h1 className="text-3xl font-semibold mb-8">Add New Social Link</h1>

      <form onSubmit={handleSubmit} className="bg-gray-800 rounded-lg p-6 space-y-6">
        <div>
          <label htmlFor="platform" className="block text-sm font-medium mb-2">
            Platform Name *
          </label>
          <input
            id="platform"
            type="text"
            value={formData.platform}
            onChange={(e) => setFormData(prev => ({ ...prev, platform: e.target.value }))}
            required
            placeholder="e.g., GitHub, LinkedIn, Twitter"
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green"
          />
        </div>

        <div>
          <label htmlFor="url" className="block text-sm font-medium mb-2">
            URL *
          </label>
          <input
            id="url"
            type="url"
            value={formData.url}
            onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
            required
            placeholder="https://..."
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green"
          />
        </div>

        <div>
          <label htmlFor="icon" className="block text-sm font-medium mb-2">
            Icon (optional)
          </label>
          <input
            id="icon"
            type="text"
            value={formData.icon}
            onChange={(e) => setFormData(prev => ({ ...prev, icon: e.target.value }))}
            placeholder="Icon name or URL"
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green"
          />
        </div>

        <div>
          <label htmlFor="display_order" className="block text-sm font-medium mb-2">
            Display Order
          </label>
          <input
            id="display_order"
            type="number"
            value={formData.display_order}
            onChange={(e) => setFormData(prev => ({ ...prev, display_order: parseInt(e.target.value) || 0 }))}
            className="w-full px-4 py-2 bg-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green"
          />
        </div>

        {error && (
          <div className="bg-red-500/20 text-red-400 p-4 rounded-lg">{error}</div>
        )}

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={saving}
            className="flex-1 bg-green text-gray-900 font-semibold py-2 px-4 rounded-lg hover:bg-green/80 transition-colors disabled:opacity-50"
          >
            {saving ? 'Creating...' : 'Create Link'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="px-4 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}

