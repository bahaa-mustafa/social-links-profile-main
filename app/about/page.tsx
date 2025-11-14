import { createClient } from '@/lib/supabase/server'
import Image from 'next/image'
import Link from 'next/link'
import type { Profile, Skill } from '@/types'

async function getProfile() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('profiles')
    .select('*')
    .single()

  return data as Profile | null
}

async function getSkills() {
  const supabase = await createClient()
  const { data } = await supabase
    .from('skills')
    .select('*')
    .order('category', { ascending: true })

  return (data || []) as Skill[]
}

export default async function AboutPage() {
  const profile = await getProfile()
  const skills = await getSkills()

  const skillsByCategory = skills.reduce((acc, skill) => {
    const category = skill.category || 'other'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

  return (
    <main className="min-h-screen p-4 py-8">
      <div className="container max-w-4xl mx-auto">
        <Link href="/" className="text-green hover:underline mb-8 inline-block">
          ← Back to Home
        </Link>

        <div className="bg-gray-800 rounded-lg p-8">
          <section className="mb-8">
            {profile?.avatar_url && (
              <div className="mb-6 flex justify-center">
                <Image
                  src={profile.avatar_url}
                  alt={profile.name || 'Avatar'}
                  width={150}
                  height={150}
                  className="rounded-full"
                />
              </div>
            )}
            <h1 className="text-3xl font-semibold mb-4 text-center">{profile?.name || 'Your Name'}</h1>
            <h2 className="text-xl text-green mb-4 text-center">{profile?.title || 'Title'}</h2>
            <p className="text-gray-300 leading-relaxed whitespace-pre-line">
              {profile?.bio || 'No bio available.'}
            </p>
            {profile?.location && (
              <p className="mt-4 text-green">📍 {profile.location}</p>
            )}
          </section>

          {Object.keys(skillsByCategory).length > 0 && (
            <section>
              <h2 className="text-2xl font-semibold mb-6">Skills</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                  <div key={category} className="bg-gray-700 rounded-lg p-4">
                    <h3 className="text-lg font-semibold mb-3 capitalize">{category}</h3>
                    <div className="flex flex-wrap gap-2">
                      {categorySkills.map((skill) => (
                        <span
                          key={skill.id}
                          className="bg-gray-600 px-3 py-1 rounded-full text-sm"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  )
}

