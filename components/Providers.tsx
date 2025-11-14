'use client'

import { useEffect, useState } from 'react'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { LocaleProvider } from '@/contexts/LocaleContext'
import Navigation from '@/components/Header/Navigation'

export function Providers({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <ThemeProvider>
      <LocaleProvider>
        {mounted && <Navigation />}
        {children}
      </LocaleProvider>
    </ThemeProvider>
  )
}

