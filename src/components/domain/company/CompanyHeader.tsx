import { MapPin, Star, Phone, Mail, MapPinned } from 'lucide-react'
import { cn, getInitials } from '@/utils/helpers'
import type { Company } from '@/data/companies'

interface CompanyHeaderProps {
  company: Company
  className?: string
}

const CompanyHeader = ({ company, className }: CompanyHeaderProps) => (
  <div className={cn('relative', className)}>
    <div className="relative h-64 overflow-hidden md:h-96">
      <img
        src={company.coverImage}
        alt={company.name}
        className="h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
    </div>
    <div className="relative -mt-20 px-4 md:-mt-28 md:px-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:gap-6">
        <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-xl border-4 border-white bg-white shadow-lg md:h-32 md:w-32">
          {company.logo ? (
            <img src={company.logo} alt={company.name} className="h-full w-full object-cover" />
          ) : (
            <span className="text-2xl font-bold text-zinc-600">{getInitials(company.name)}</span>
          )}
        </div>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-white drop-shadow-lg md:text-4xl">{company.name}</h1>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-white/90">
            <div className="flex items-center gap-1">
              <MapPin className="h-4 w-4" />
              <span>{company.city}, {company.department}</span>
            </div>
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>{company.rating}</span>
              <span className="text-white/70">({company.reviewCount} reseñas)</span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {company.sportTypes.map((sport) => (
              <span
                key={sport}
                className="rounded-full bg-white/20 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm"
              >
                {sport}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm dark:border-zinc-700 dark:bg-zinc-800 md:flex-row md:items-center md:gap-6">
        {company.phone && (
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            <Phone className="h-4 w-4 text-zinc-400" />
            <span>{company.phone}</span>
          </div>
        )}
        {company.email && (
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            <Mail className="h-4 w-4 text-zinc-400" />
            <span>{company.email}</span>
          </div>
        )}
        {company.address && (
          <div className="flex items-center gap-2 text-sm text-zinc-600 dark:text-zinc-300">
            <MapPinned className="h-4 w-4 text-zinc-400" />
            <span>{company.address}</span>
          </div>
        )}
      </div>
    </div>
  </div>
)

export default CompanyHeader
