'use client'

import { useEffect, useState } from 'react'
import { getThemeComponent } from './index'
import type { Company, CompanyTheme } from '@/data/companies'

interface ThemePageWrapperProps {
  company: Company
  paramsSlug: string
}

export default function ThemePageWrapper({ company, paramsSlug }: ThemePageWrapperProps) {
  const [resolvedTheme, setResolvedTheme] = useState<CompanyTheme | undefined>(company.theme)

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem('company_themes') ?? '{}')
    const saved = stored[paramsSlug] as CompanyTheme | undefined
    if (saved) {
      setResolvedTheme(saved)
    }
  }, [paramsSlug])

  const finalCompany = { ...company, theme: resolvedTheme }
  const ThemeComponent = getThemeComponent(finalCompany.theme)

  return <ThemeComponent company={finalCompany} />
}
