/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import React, { useEffect } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

import L, { LatLngExpression } from 'leaflet'
import { ChangeView } from '../ui/map-view'

const UserIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/128/4821/4821951.png',
  iconSize: [45, 45],
})

const DeliveryIcon = new L.Icon({
  iconUrl: 'https://cdn-icons-png.flaticon.com/128/5126/5126810.png',
  iconSize: [45, 45],
})

type LiveMapProps = {
  UserLocation: { lat: number; lng: number } | null
  DeliveryLocation: { lat: number; lng: number } | null
  setUserLocation?: ({ lat, lng }: { lat: number; lng: number }) => void
  setDeliveryLocation?: ({ lat, lng }: { lat: number; lng: number }) => void
}

function Recenter({ position }: { position: [number, number] }) {
  const map = useMap()
  const [lat, lng] = position
  useEffect(() => {
    if (lat && lng) {
      map.setView(position, map.getZoom(), { animate: true })
    }
  }, [position, map])
  return null
}

const LiveMap = ({ UserLocation, DeliveryLocation }: LiveMapProps) => {
  const center: LatLngExpression | [number, number] = DeliveryLocation
    ? [DeliveryLocation.lat ?? 0, DeliveryLocation.lng ?? 0]
    : [UserLocation?.lat ?? 0, UserLocation?.lng ?? 0]

  const linePosition =
    DeliveryLocation && UserLocation
      ? [
          [UserLocation.lat, UserLocation.lng],
          [DeliveryLocation.lat, DeliveryLocation.lng],
        ]
      : []

  return (
    <div className="w-full h-[500px] rounded-xl overflow-hidden border-2 shadow relative">
      <MapContainer center={center} zoom={13} className="w-full h-full z-10" scrollWheelZoom>
        <Recenter position={center as any} />
        <TileLayer
          attribution="&copy; OpenStreetMap contributors"
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <ChangeView lat={DeliveryLocation?.lat ?? 0} lng={DeliveryLocation?.lng ?? 0} />
        <Marker position={[UserLocation?.lat ?? 0, UserLocation?.lng ?? 0]} icon={UserIcon}>
          <Popup>Delivery Address</Popup>
        </Marker>
        {DeliveryLocation && (
          <Marker
            position={[DeliveryLocation?.lat ?? 0, DeliveryLocation?.lng ?? 0]}
            icon={DeliveryIcon}
          >
            <Popup>Delivery Boy</Popup>
          </Marker>
        )}
        <Polyline positions={linePosition as any} color="yellow" />
      </MapContainer>
    </div>
  )
}

export default LiveMap
