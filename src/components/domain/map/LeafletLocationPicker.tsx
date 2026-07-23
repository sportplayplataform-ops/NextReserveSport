'use client'
import { useState } from 'react'
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet'

interface LeafletLocationPickerProps {
  center: [number, number]
  onLocationSelect: (pos: { lat: number; lng: number }) => void
}

const ClickHandler = ({ onLocationSelect }: { onLocationSelect: (pos: { lat: number; lng: number }) => void }) => {
  useMapEvents({
    click(e) {
      onLocationSelect({ lat: e.latlng.lat, lng: e.latlng.lng })
    },
  })
  return null
}

const LeafletLocationPicker = ({ center, onLocationSelect }: LeafletLocationPickerProps) => {
  const [marker, setMarker] = useState<[number, number] | null>(null)

  const handleClick = (pos: { lat: number; lng: number }) => {
    setMarker([pos.lat, pos.lng])
    onLocationSelect(pos)
  }

  return (
    <MapContainer
      center={center}
      zoom={15}
      className="h-full w-full"
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickHandler onLocationSelect={handleClick} />
      {marker && <Marker position={marker} />}
    </MapContainer>
  )
}

export default LeafletLocationPicker
