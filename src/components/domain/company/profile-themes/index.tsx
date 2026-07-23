import type { Company, CompanyTheme } from '@/data/companies'
import ClassicTheme from './ClassicTheme'
import ModernTheme from './ModernTheme'
import VibrantTheme from './VibrantTheme'

const themeComponents: Record<CompanyTheme, React.ComponentType<{ company: Company }>> = {
  classic: ClassicTheme,
  modern: ModernTheme,
  vibrant: VibrantTheme,
}

export function getThemeComponent(theme?: CompanyTheme) {
  return themeComponents[theme ?? 'classic'] ?? ClassicTheme
}
