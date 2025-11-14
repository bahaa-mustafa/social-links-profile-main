'use client'

import { useLocale } from '@/contexts/LocaleContext'
import type { Locale } from '@/lib/i18n'

export default function LanguageSwitcher() {
  const { locale, setLocale } = useLocale()

  const toggleLocale = () => {
    setLocale(locale === 'ar' ? 'en' : 'ar')
  }

  return (
    <button
      onClick={toggleLocale}
      className="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors font-medium text-sm"
      aria-label="Switch language"
    >
      {locale === 'ar' ? 'EN' : 'AR'}
    </button>
  )
}

