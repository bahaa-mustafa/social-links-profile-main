'use client'

import Image from 'next/image'
import { useLocale } from '@/contexts/LocaleContext'
import type { Profile } from '@/types'

interface AboutSectionProps {
  profile: Profile | null
}

export default function AboutSection({ profile }: AboutSectionProps) {
  const { t, locale } = useLocale()

  return (
    <section id="about" className="py-20 px-4 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t.about.title}
          </h2>
          <div className="w-24 h-1 bg-green mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          {profile?.avatar_url && (
            <div className="relative">
              <div className="absolute inset-0 bg-green/20 rounded-2xl transform rotate-6" />
              <Image
                src={profile.avatar_url}
                alt={profile.name || 'Profile'}
                width={500}
                height={500}
                className="relative rounded-2xl shadow-2xl"
              />
            </div>
          )}

          {/* Content */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">
                {profile?.name || 'Your Name'}
              </h3>
              <p className="text-lg text-green mb-4">
                {profile?.title || 'Title'}
              </p>
              {profile?.location && (
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  📍 {profile.location}
                </p>
              )}
            </div>
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">
                {profile?.bio || t.about.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

