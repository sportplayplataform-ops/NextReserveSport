'use client'
import { useEffect } from 'react'
import dynamic from 'next/dynamic'
import { cn } from '@/utils/helpers'
import { Spinner } from '@/components/ui/Spinner'

interface MapMarker {
  lat: number
  lng: number
  popup?: string
}

interface MapViewProps {
  center?: [number, number]
  zoom?: number
  markers?: MapMarker[]
  className?: string
  height?: string
}

const MapInner = dynamic(
  () => import('./LeafletMap'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full min-h-[200px] items-center justify-center rounded-lg bg-zinc-100">
        <Spinner size="md" />
      </div>
    ),
  }
)

export default function MapView({ center, zoom, markers, className, height }: MapViewProps) {
  useEffect(() => {
    async function fixLeafletIcons() {
      const L = (await import('leaflet')).default
      delete (L.Icon.Default.prototype as any)._getIconUrl
      L.Icon.Default.mergeOptions({
        iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
        iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
      })
    }
    fixLeafletIcons()
  }, [])

  return (
    <div className={cn('rounded-lg overflow-hidden', className)} style={{ height: height || '400px' }}>
      <MapInner center={center} zoom={zoom} markers={markers} />
    </div>
  )
}
