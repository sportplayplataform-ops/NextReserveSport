import Link from 'next/link'
import { cn } from '@/utils/helpers'
import { ChevronRight } from 'lucide-react'

interface Breadcrumb {
  label: string
  href?: string
}

interface PageHeaderProps {
  title: string
  subtitle?: string
  breadcrumbs?: Breadcrumb[]
  actions?: React.ReactNode
}

const PageHeader = ({ title, subtitle, breadcrumbs, actions }: PageHeaderProps) => (
  <div className="mb-8">
    {breadcrumbs && breadcrumbs.length > 0 && (
      <nav className="mb-2 flex items-center gap-1 text-sm text-zinc-500">
        {breadcrumbs.map((crumb, index) => {
          const isLast = index === breadcrumbs.length - 1
          return (
            <span key={index} className="flex items-center gap-1">
              {index > 0 && <ChevronRight className="h-3.5 w-3.5" />}
              {crumb.href && !isLast ? (
                <Link href={crumb.href} className="transition-colors hover:text-emerald-600">
                  {crumb.label}
                </Link>
              ) : (
                <span className={cn(isLast && 'text-zinc-900')}>{crumb.label}</span>
              )}
            </span>
          )
        })}
      </nav>
    )}
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold text-zinc-900 sm:text-3xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
      </div>
      {actions && <div className="flex items-center gap-3">{actions}</div>}
    </div>
  </div>
)

export { PageHeader }
