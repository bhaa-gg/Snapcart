'use client'
import { getSocket } from '@/lib/socket'
import React, { useEffect } from 'react'
import { toast } from 'sonner'

type GeoUpdaterProps = {
  userId: string
}

const GeoUpdater = ({ userId }: GeoUpdaterProps) => {
  const socket = getSocket()
  socket.emit('identity', userId)
  useEffect(() => {
    if (!userId) return
    if (!navigator.geolocation) return
    const watcher = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        socket.emit('update-location', { userId, lat: latitude, lng: longitude })
      },
      (err) => toast.error(err.message ?? 'Error updating location', { position: 'top-center' }),
      { enableHighAccuracy: true },
    )
    return () => navigator.geolocation.clearWatch(watcher)
  }, [userId])

  return null
}

export default GeoUpdater
