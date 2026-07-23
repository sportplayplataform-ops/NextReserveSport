'use client'
import dynamic from 'next/dynamic'
import { Spinner } from '@/components/ui/Spinner'

const MapViewInner = dynamic(() => import('./MapView'), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[300px] items-center justify-center rounded-lg bg-zinc-100">
      <Spinner size="md" />
    </div>
  ),
})

interface MapViewWrapperProps {
  center?: [number, number]
  zoom?: number
  markers?: Array<{ lat: number; lng: number; popup?: string }>
  className?: string
  height?: string
}

export default function MapViewWrapper(props: MapViewWrapperProps) {
  return <MapViewInner {...props} />
}
