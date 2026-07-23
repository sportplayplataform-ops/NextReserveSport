'use client'
import { useState, useCallback } from 'react'
import dynamic from 'next/dynamic'
import { Search } from 'lucide-react'
import { cn } from '@/utils/helpers'

interface LocationPickerProps {
  initialPosition?: [number, number]
  onLocationSelect: (position: { lat: number; lng: number; address: string }) => void
  className?: string
}

const LeafletLocationPicker = dynamic(
  () => import('./LeafletLocationPicker'),
  { ssr: false }
)

const LocationPicker = ({ initialPosition, onLocationSelect, className }: LocationPickerProps) => {
  const [address, setAddress] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [mapKey, setMapKey] = useState(0)
  const [center, setCenter] = useState<[number, number]>(initialPosition ?? [4.5709, -74.2973])

  const reverseGeocode = useCallback(async (lat: number, lng: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&addressdetails=1&accept-language=es`,
        { headers: { 'User-Agent': 'NextReserveSport/1.0' } }
      )
      const data = await res.json()
      const addr = data.display_name ?? ''
      setAddress(addr)
      return addr
    } catch {
      setAddress('Dirección no disponible')
      return ''
    }
  }, [])

  const handleLocationSelect = async (pos: { lat: number; lng: number }) => {
    const addr = await reverseGeocode(pos.lat, pos.lng)
    onLocationSelect({ ...pos, address: addr })
  }

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}&limit=1&accept-language=es`,
        { headers: { 'User-Agent': 'NextReserveSport/1.0' } }
      )
      const data = await res.json()
      if (data.length > 0) {
        const pos: [number, number] = [parseFloat(data[0].lat), parseFloat(data[0].lon)]
        setCenter(pos)
        setMapKey((k) => k + 1)
      }
    } catch {
      // ignore search errors
    }
  }

  return (
    <div className={cn('space-y-3', className)}>
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
          placeholder="Buscar dirección..."
          className="w-full rounded-lg border border-zinc-200 bg-white py-2 pl-10 pr-3 text-sm text-zinc-900 placeholder-zinc-400 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 dark:border-zinc-700 dark:bg-zinc-800 dark:text-white dark:placeholder-zinc-500"
        />
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
      </div>
      <div className="h-80 overflow-hidden rounded-xl" style={{ height: 400 }}>
        <LeafletLocationPicker
          key={mapKey}
          center={center}
          onLocationSelect={handleLocationSelect}
        />
      </div>
      {address && (
        <p className="text-xs text-zinc-500 dark:text-zinc-400">{address}</p>
      )}
    </div>
  )
}

export default LocationPicker
