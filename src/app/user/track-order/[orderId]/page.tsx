/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import DeliveryLoadingAnimation from '@/components/global/loadin'
import LiveMap from '@/components/Home/live-map'
import { Button } from '@/components/ui/button'
import DeliveryChatBox from '@/components/ui/delivery-chat-box'
import { LocationType, OrderStatus } from '@/lib/constants'
import { getSocket } from '@/lib/socket'
import { RootState } from '@/redux/store'
import axios from 'axios'
import { ArrowLeft } from 'lucide-react'
import { useParams, useRouter } from 'next/navigation'
import React, { useEffect, useState, useTransition } from 'react'
import { useSelector } from 'react-redux'
import { toast } from 'sonner'

const TrackOrder = () => {
  const router = useRouter()
  const { orderId } = useParams()
  const { userData } = useSelector((state: RootState) => state.user)

  const [DeliveryLocation, setDeliveryLocation] = useState<LocationType | null>(null)
  const [UserLocation, setUserLocation] = useState<LocationType | null>(null)
  const [Order, setOrder] = useState<any>(null)

  const [pending, startTransition] = useTransition()

  const getOrdersById = () => {
    startTransition(async () => {
      await axios
        .get(`/api/user/get-order/${orderId}`)
        .then((res) => {
          console.log({ track: res.data })
          if (
            res.data.order.status === OrderStatus.DELIVERED ||
            res.data.order.status === OrderStatus.PENDING
          ) {
            router.push('/user/my-orders')
            return
          }
          setOrder(res.data.order)
          setDeliveryLocation({
            lat: res?.data?.order?.assignedDeliveryBoy?.Location.coordinates[1],
            lng: res?.data?.order?.assignedDeliveryBoy?.Location.coordinates[0],
          })
          setUserLocation({
            lat: res?.data?.order?.address.lat,
            lng: res?.data?.order?.address.lng,
          })
        })
        .catch((err) => {
          console.log(err)
          toast.error(err.response.data.message, { position: 'top-center' })
        })
    })
  }

  useEffect(() => {
    getOrdersById()
  }, [userData?._id])

  useEffect((): any => {
    if (!Order) return
    const socket = getSocket()

    socket.on('update-deliveryBoy-location', ({ userId, location }) => {
      if (userId.toString() == Order.assignedDeliveryBoy._id.toString()) {
        setDeliveryLocation({
          lat: location.coordinates[1],
          lng: location.coordinates[0],
        })
      }
    })

    return () => socket.off('update-deliveryBoy-location')
  }, [Order])

  useEffect((): any => {
    const socket = getSocket()
    console.log({ socket })
    socket.on('order-status-update', (data: any) => {
      if (data.status === OrderStatus.DELIVERED || data.status === OrderStatus.PENDING) {
        router.push('/user/my-orders')
      }
    })
    return () => socket.off('order-status-update')
  }, [])

  if (pending) {
    return (
      <div className="max-w-4xl mt-10 mx-auto">
        <DeliveryLoadingAnimation />
      </div>
    )
  }
  return (
    <div className="w-full min-h-screen bg-transparent ">
      <div className="max-w-2xl mx-auto pb-24">
        <div className="sticky top-5 z-50 flex gap-3 items-center p-4 rounded border border-black/10 dark:border-zinc-800 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow">
          <Button
            onClick={() => router.back()}
            size="icon"
            className="rounded-full cursor-pointer border border-gray-300 dark:border-zinc-700"
          >
            <ArrowLeft className="size-5 text-yellow-700 dark:text-white" />
          </Button>

          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-zinc-100">Track Order</h2>
            <p className="text-sm text-gray-600 dark:text-zinc-400">
              Order #{Order?.order?.id.toString().slice(-6)}{' '}
              <span className="font-semibold text-yellow-700 dark:text-yellow-500">
                {Order?.status}
              </span>
            </p>
          </div>
        </div>

        <div className="px-4 mt-6 space-y-4">
          <div className="rounded-3xl overflow-hidden border border-gray-200 dark:border-zinc-800 shadow dark:shadow-zinc-900/40">
            <LiveMap UserLocation={UserLocation} DeliveryLocation={DeliveryLocation} />
          </div>

          <DeliveryChatBox
            role="user"
            orderId={orderId?.toString() ?? ''}
            deliveryBoyId={userData?._id.toString() ?? ''}
          />
        </div>
      </div>
    </div>
  )
}

export default TrackOrder
