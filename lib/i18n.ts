import ar from '@/locales/ar.json'
import en from '@/locales/en.json'

export type Locale = 'ar' | 'en'

export const locales: Locale[] = ['ar', 'en']
export const defaultLocale: Locale = 'ar'

export const translations = {
  ar,
  en,
} as const

export function getTranslations(locale: Locale = defaultLocale) {
  return translations[locale]
}

export function getDir(locale: Locale) {
  return locale === 'ar' ? 'rtl' : 'ltr'
}

