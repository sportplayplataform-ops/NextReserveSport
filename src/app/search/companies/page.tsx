'use client'
import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import { Button } from '@/components/ui'
import CompanyCard from '@/components/domain/company/CompanyCard'
import { companies } from '@/data/companies'

const SPORT_TYPES = ['Todos', 'Fútbol', 'Tenis', 'Pádel', 'Golf', 'Baloncesto']

export default function SearchCompaniesPage() {
  const [selectedSport, setSelectedSport] = useState('Todos')
  const [city, setCity] = useState('')

  const filtered = useMemo(() => {
    return companies.filter((c) => {
      const matchSport = selectedSport === 'Todos' || c.sportTypes.includes(selectedSport)
      const matchCity = !city.trim() || c.city.toLowerCase().includes(city.trim().toLowerCase())
      return matchSport && matchCity
    })
  }, [selectedSport, city])

  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="mb-6 text-3xl font-bold text-zinc-900 dark:text-white">
        Buscar Canchas Deportivas
      </h1>

      <div className="mb-8 space-y-4">
        <div className="flex flex-wrap gap-2">
          {SPORT_TYPES.map((sport) => (
            <button
              key={sport}
              onClick={() => setSelectedSport(sport)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                selectedSport === sport
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
              }`}
            >
              {sport}
            </button>
          ))}
        </div>
        <div className="flex gap-3">
          <div className="relative flex-1 max-w-xs">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Filtrar por ciudad..."
              className="w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 pl-10 text-sm text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-600 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500"
            />
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
          </div>
          <Button variant="primary">Buscar</Button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <p className="text-lg font-medium text-zinc-500 dark:text-zinc-400">
            No encontramos canchas con esos filtros
          </p>
          <p className="mt-1 text-sm text-zinc-400 dark:text-zinc-500">
            Intenta ajustar los filtros de búsqueda
          </p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((company) => (
            <CompanyCard key={company.id} company={company} />
          ))}
        </div>
      )}
    </div>
  )
}
