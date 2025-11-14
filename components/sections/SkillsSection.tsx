'use client'

import { useLocale } from '@/contexts/LocaleContext'
import type { Skill } from '@/types'

interface SkillsSectionProps {
  skills: Skill[]
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const { t, locale } = useLocale()

  const skillsByCategory = skills.reduce((acc, skill) => {
    const category = skill.category || 'other'
    if (!acc[category]) {
      acc[category] = []
    }
    acc[category].push(skill)
    return acc
  }, {} as Record<string, Skill[]>)

  const categoryIcons: Record<string, string> = {
    frontend: '💻',
    backend: '⚙️',
    tools: '🛠️',
    other: '📦',
  }

  const categoryLabels: Record<string, { ar: string; en: string }> = {
    frontend: { ar: 'واجهات أمامية', en: 'Frontend' },
    backend: { ar: 'واجهات خلفية', en: 'Backend' },
    tools: { ar: 'أدوات', en: 'Tools' },
    other: { ar: 'أخرى', en: 'Other' },
  }

  return (
    <section className="py-20 px-4 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
            {t.skills.title}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 mb-4">
            {t.skills.subtitle}
          </p>
          <div className="w-24 h-1 bg-green mx-auto" />
        </div>

        {Object.keys(skillsByCategory).length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400">No skills added yet.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
              <div
                key={category}
                className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{categoryIcons[category] || '📦'}</span>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    {categoryLabels[category]?.[locale] || category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill) => (
                    <span
                      key={skill.id}
                      className="px-3 py-1.5 bg-green/10 dark:bg-green/20 text-green dark:text-green rounded-lg text-sm font-medium border border-green/20"
                    >
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

