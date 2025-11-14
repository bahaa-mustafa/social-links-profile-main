'use client'

import { useLocale } from '@/contexts/LocaleContext'
import type { Profile, SocialLink } from '@/types'
import { Mail, MapPin } from 'lucide-react'

interface ContactSectionProps {
  profile: Profile | null
  socialLinks: SocialLink[]
}

export default function ContactSection({ profile, socialLinks }: ContactSectionProps) {
  const { t, locale } = useLocale()

  return (
    <section id="contact" className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t.contact.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            {t.contact.subtitle}
          </p>
          <div className="w-24 h-1 bg-green mx-auto" />
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 md:p-12 shadow-xl border border-gray-200 dark:border-gray-700">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            {/* Contact Info */}
            <div className="space-y-6">
              {profile?.location && (
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-green/10 dark:bg-green/20 rounded-lg">
                    <MapPin className="w-6 h-6 text-green" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                      {t.contact.location}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">{profile.location}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Social Links */}
            {socialLinks.length > 0 && (
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
                  {t.contact.social}
                </h3>
                <div className="flex flex-wrap gap-3">
                  {socialLinks.map((link) => (
                    <a
                      key={link.id}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-green hover:text-gray-900 dark:hover:text-gray-900 transition-all transform hover:scale-105 font-medium text-sm"
                    >
                      {link.platform}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

