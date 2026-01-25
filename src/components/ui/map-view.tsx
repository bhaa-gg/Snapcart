'use client'
import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L, { Icon, LeafletEvent } from 'leaflet'
import axios from 'axios'

type MapViewProps = {
  lat: number
  lng: number
  setPosition: (lat: number, lng: number) => void
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  setPositionData: (values: any) => void
}

const markerIcon = new Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/128/684/684908.png',
  iconSize: [40, 40],
  iconAnchor: [20, 40],
})

export const ChangeView = ({ lat, lng }: { lat: number; lng: number }) => {
  const map = useMap()

  useEffect(() => {
    if (lat && lng) {
      map.setView([lat, lng], 15, { animate: true })
    }
  }, [lat, lng, map])

  return null
}

const MapView = ({ lat, lng, setPosition, setPositionData }: MapViewProps) => {
  const call = async () => {
    try {
      const res = await axios.get(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lng}&format=json`,
      )
      console.log({ res })
      setPositionData(res.data)
    } catch (error) {
      console.log('Error in reverse geocoding:', error)
    }
  }
  useEffect(() => {
    if (!lat || !lng) return
    call()
  }, [lat, lng])
  if (!lat || !lng)
    return (
      <div className="w-full h-full flex items-center justify-center text-gray-500">
        Location not available
      </div>
    )

  return (
    <MapContainer center={[lat, lng]} zoom={13} className="w-full h-full z-10" scrollWheelZoom>
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      <ChangeView lat={lat} lng={lng} />

      <Marker
        position={[lat, lng]}
        draggable
        icon={markerIcon}
        eventHandlers={{
          dragend: (e: LeafletEvent) => {
            const marker = e.target as L.Marker
            const { lat, lng } = marker.getLatLng()
            setPosition(lat, lng)
          },
        }}
      />
    </MapContainer>
  )
}

export default MapView
