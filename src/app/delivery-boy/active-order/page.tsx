/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { RootState } from '@/redux/store'
import axios from 'axios'
import React, { useEffect, useState, useTransition } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'
import { getSocket } from '@/lib/socket'
// import LiveMap from '@/components/Home/live-map'

import dynamic from 'next/dynamic'
const LiveMap = dynamic(() => import('@/components/Home/live-map'), {
  ssr: false,
})

import DeliveryChatBox from '@/components/ui/delivery-chat-box'
import { Button } from '@/components/ui/button'
import OtpDialog from '@/components/Home/OtpDialog'
import { useRouter } from 'next/navigation'
import DeliveryLoadingAnimation from '@/components/global/loadin'

const AdminCurrentOrder = () => {
  const router = useRouter()
  const { userData } = useSelector((state: RootState) => state.user)
  const [ActiveOrder, setActiveOrder] = useState<any>(null)
  const [UserLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)
  const [OtpDialogShow, setOtpDialogShow] = useState<boolean>(false)
  const [DeliveryLocation, setDeliveryLocation] = useState<{ lat: number; lng: number } | null>(
    null,
  )

  const [pending, startTransition] = useTransition()
  const fetchCurrentOrder = () => {
    startTransition(async () => {
      await axios
        .get('/api/delivery/current-order')
        .then((res) => {
          console.log({ res })
          setActiveOrder(res.data.assignment)
          setUserLocation({
            lat: res.data.assignment?.order.address.lat,
            lng: res.data.assignment?.order.address.lng,
          })
        })
        .catch((err) => {
          console.log(err)
          router.push('/')
        })
    })
  }

  const handleDelivery = async () => {
    await axios
      .post('/api/delivery/otp/send', { orderId: ActiveOrder?.order._id })
      .then((res) => {
        console.log(res.data)
        setOtpDialogShow(true)
      })
      .catch((err) => {
        console.log(err)
        toast.error(err.response.data.message, { position: 'top-center' })
      })
  }
  const handleVerify = async (otp: string) => {
    await axios
      .post('/api/delivery/otp/verify', { orderId: ActiveOrder?.order._id, otp })
      .then((res) => {
        console.log(res.data)
        setOtpDialogShow(false)
        setActiveOrder(null)
        router.push('/')
      })

      .catch((err) => {
        console.log(err)
        toast.error(err.response.data.message, { position: 'top-center' })
      })
  }

  useEffect(() => {
    if (!userData?._id) return
    if (!navigator.geolocation) return
    const socket = getSocket()
    const watcher = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        setDeliveryLocation({
          lat: latitude,
          lng: longitude,
        })
        socket.emit('update-location', { userId: userData?._id, lat: latitude, lng: longitude })
      },
      (err) => toast.error(err.message ?? 'Check your location', { position: 'top-center' }),
      { enableHighAccuracy: true },
    )
    return () => navigator.geolocation.clearWatch(watcher)
  }, [userData])
  useEffect(() => {
    if (!userData?._id) return
    fetchCurrentOrder()
  }, [userData?._id])

  useEffect((): any => {
    const socket = getSocket()
    socket.on('update-deliveryBoy-location', ({ userId, location }) => {
      if (userId === userData?._id) {
        setDeliveryLocation({
          lat: location.coordinates[1],
          lng: location.coordinates[0],
        })
      }
    })
    return () => socket.off('update-deliveryBoy-location')
  }, [])

  if (!DeliveryLocation || pending) {
    return (
      <div className="max-w-4xl mt-10 mx-auto">
        <DeliveryLoadingAnimation />
      </div>
    )
  }
  if (!ActiveOrder && !UserLocation) return null

  return (
    <>
      <div className="p-4 min-h-screen bg-transparent ">
        <div className="max-w-3xl mx-auto space-y-2">
          <h1 className="text-2xl font-black text-yellow-700 dark:text-yellow-500">
            Active Delivery
          </h1>

          <p className="text-sm text-gray-700 dark:text-zinc-400">
            Order ID: #{ActiveOrder?.order?._id.toString().slice(-6)}
          </p>

          <div
            key={`${UserLocation}-${DeliveryLocation}`}
            className="mb-6 space-y-2 rounded-xl overflow-hidden border border-gray-200 dark:border-zinc-800 shadow-lg dark:shadow-zinc-900/40"
          >
            <LiveMap
              key={`${UserLocation}-${DeliveryLocation}`}
              UserLocation={UserLocation}
              DeliveryLocation={DeliveryLocation}
              setUserLocation={setUserLocation}
              setDeliveryLocation={setDeliveryLocation}
            />
          </div>

          <DeliveryChatBox
            role="delivery_boy"
            orderId={ActiveOrder?.order?._id}
            deliveryBoyId={userData?._id?.toString() ?? ''}
          />

          <div className="mt-6 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow p-6">
            {!ActiveOrder?.order?.deliveryOptVerification && !OtpDialogShow && (
              <Button
                onClick={handleDelivery}
                className="w-full text-white cursor-pointer transition-all active:scale-95 hover:scale-105"
              >
                Mark as Delivered
              </Button>
            )}

            {ActiveOrder?.order?.deliveryOptVerification && (
              <div className="text-center font-bold animate-bounce text-yellow-700 dark:text-yellow-500">
                Delivery Confirmed
              </div>
            )}
          </div>
        </div>
      </div>

      {OtpDialogShow && (
        <OtpDialog open={OtpDialogShow} onSubmit={handleVerify} setOpen={setOtpDialogShow} />
      )}
    </>
  )
}

export default AdminCurrentOrder
