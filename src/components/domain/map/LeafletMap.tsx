'use client'
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet'

interface MapMarker {
  lat: number
  lng: number
  popup?: string
}

interface LeafletMapProps {
  center?: [number, number]
  zoom?: number
  markers?: MapMarker[]
}

const LeafletMap = ({ center, zoom, markers }: LeafletMapProps) => (
  <MapContainer
    center={center ?? [4.5709, -74.2973]}
    zoom={zoom ?? 6}
    className="h-full w-full"
    scrollWheelZoom={false}
  >
    <TileLayer
      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
    />
    {markers?.map((m, i) => (
      <Marker key={i} position={[m.lat, m.lng]}>
        {m.popup && <Popup>{m.popup}</Popup>}
      </Marker>
    ))}
  </MapContainer>
)

export default LeafletMap
