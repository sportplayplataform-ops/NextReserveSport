'use client'
import Link from 'next/link'
import { MapPin, Star, ChevronRight } from 'lucide-react'
import { cn, formatCurrency, getInitials } from '@/utils/helpers'
import type { Company } from '@/data/companies'

interface CompanyCardProps {
  company: Company
  className?: string
}

const CompanyCard = ({ company, className }: CompanyCardProps) => (
  <Link
    href={`/company/${company.slug}`}
    className={cn(
      'group block overflow-hidden rounded-xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg',
      className
    )}
  >
    <div className="relative h-40 overflow-hidden">
      <img
        src={company.coverImage}
        alt={company.name}
        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
      <div className="absolute bottom-2 left-2 flex items-center gap-2">
        <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-white">
          {company.logo ? (
            <img src={company.logo} alt={company.name} className="h-full w-full object-cover" />
          ) : (
            <span className="text-xs font-bold text-zinc-600">{getInitials(company.name)}</span>
          )}
        </div>
      </div>
    </div>
    <div className="p-3">
      <h3 className="font-semibold text-zinc-900 dark:text-white truncate">{company.name}</h3>
      <div className="mt-1 flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
        <MapPin className="h-3 w-3" />
        <span>{company.city}</span>
      </div>
      <div className="mt-2 flex flex-wrap gap-1">
        {company.sportTypes.map((sport) => (
          <span
            key={sport}
            className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
          >
            {sport}
          </span>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-1 text-sm">
          <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
          <span className="font-medium text-zinc-900 dark:text-white">{company.rating}</span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">({company.reviewCount})</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
            {formatCurrency(company.pricePerHour, company.currency)}
          </span>
          <span className="text-xs text-zinc-500 dark:text-zinc-400">/hora</span>
          <ChevronRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-0.5" />
        </div>
      </div>
    </div>
  </Link>
)

export default CompanyCard
