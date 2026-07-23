'use client'
import { useState, useMemo } from 'react'
import { MapPin } from 'lucide-react'
import MapView from '@/components/domain/map/MapViewWrapper'
import { companies } from '@/data/companies'
import { formatCurrency } from '@/utils/helpers'

const SPORT_TYPES = ['Todos', 'Fútbol', 'Tenis', 'Pádel', 'Golf', 'Baloncesto']

export default function SearchMapPage() {
  const [selectedSport, setSelectedSport] = useState('Todos')

  const filtered = useMemo(() => {
    return selectedSport === 'Todos'
      ? companies
      : companies.filter((c) => c.sportTypes.includes(selectedSport))
  }, [selectedSport])

  const markers = useMemo(() => {
    return filtered.map((c) => ({
      lat: c.lat,
      lng: c.lng,
      popup: `<strong>${c.name}</strong><br/>${formatCurrency(c.pricePerHour, c.currency)}/hora`,
    }))
  }, [filtered])

  return (
    <div className="flex h-[calc(100vh-64px)]">
      <aside className="w-[300px] shrink-0 overflow-y-auto border-r border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-900">
        <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">Cercas de ti</h2>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          Mostrando canchas cercanas
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {SPORT_TYPES.map((sport) => (
            <button
              key={sport}
              onClick={() => setSelectedSport(sport)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                selectedSport === sport
                  ? 'bg-emerald-600 text-white'
                  : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700'
              }`}
            >
              {sport}
            </button>
          ))}
        </div>

        <div className="mt-4 space-y-3">
          {filtered.length === 0 ? (
            <p className="py-8 text-center text-sm text-zinc-400 dark:text-zinc-500">
              No hay canchas cercanas
            </p>
          ) : (
            filtered.map((c) => (
              <div
                key={c.id}
                className="flex items-start gap-3 rounded-lg border border-zinc-100 p-3 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:hover:bg-zinc-800"
              >
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-zinc-900 dark:text-white">{c.name}</p>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">{c.city}</p>
                  <p className="mt-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    {formatCurrency(c.pricePerHour, c.currency)}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>

      <main className="flex-1">
        <MapView
          center={[4.5709, -74.2973]}
          zoom={6}
          markers={markers}
          className="h-full w-full rounded-none"
          height="100%"
        />
      </main>
    </div>
  )
}
