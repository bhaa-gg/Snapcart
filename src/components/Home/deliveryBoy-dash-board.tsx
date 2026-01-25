/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { IDeliveryAssignment } from '@/models/deliveryAssignment'
import React, { useEffect, useTransition } from 'react'
import AssignmentCard from '../ui/assignment-card'
import { IOrder } from '@/models/order.model'
import { useDeliveryBoyOrders } from '@/services/deliveryBoy/use-delivery-boy-queries'
import { getSocket } from '@/lib/socket'
import { useQueryClient } from '@tanstack/react-query'
import axios from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { Package } from 'lucide-react'
import DeliveryLoadingAnimation from '../global/loadin'
import { ChartBarMixed } from './Chart'
import { ChartLineLabel } from './CharLine'
import { Button } from '../ui/button'

export type CustomIDeliveryAssignment = IDeliveryAssignment & { order: IOrder }

type DeliveryBoyDashBoardProps = {
  earning: number
}
const DeliveryBoyDashBoard = ({ earning }: DeliveryBoyDashBoardProps) => {
  const { data, isLoading, isError } = useDeliveryBoyOrders()
  const queryClient = useQueryClient()

  const router = useRouter()

  const [pending, startTransition] = useTransition()
  const [OrderPending, startTransitionOrder] = useTransition()

  const handleAccept = (id: string) => {
    startTransition(async () => {
      await axios
        .post(`/api/delivery/assignment/${id}/accept-assignment`)
        .then((res) => {
          console.log(res.data)
          router.push('/delivery-boy/active-order')
        })
        .catch((err) => {
          console.log(err)
          toast.error(err.response.data.message, { position: 'top-center' })
        })
    })
  }

  const handleReject = (id: string) => {}

  const fetchCurrentOrder = () => {
    startTransitionOrder(async () => {
      await axios
        .get('/api/delivery/current-order')
        .then((res) => {
          console.log({ res })
          if (res.data.assignment) {
            router.push('/delivery-boy/active-order')
          }
        })
        .catch((err) => {
          console.log(err)
        })
    })
  }

  useEffect((): any => {
    fetchCurrentOrder()
    const socket = getSocket()
    socket.on('new-assignment', (deliveryAssignment) => {
      queryClient.invalidateQueries({ queryKey: ['orders-delivery-boy'] })
    })
    socket?.on('order-assigned', ({ orderId, assignedDeliveryBoy }) => {
      queryClient.invalidateQueries({ queryKey: ['orders-delivery-boy'] })
    })
    return () => {
      socket?.off('new-assignment')
      socket?.off('order-assigned')
    }
  }, [])

  if (OrderPending || isLoading)
    return (
      <div className="max-w-5xl space-y-4 mx-auto">
        <DeliveryLoadingAnimation />
      </div>
    )

  if (!data?.length || isError) {
    const todayEarning = [
      {
        month: 'Today',
        desktop: earning,
        deliveries: earning / 40,
      },
    ]
    return (
      <div className="flex  items-center justify-center min-h-screen bg-transparent p-6">
        <div className="max-w-md  w-full text-center">
          <h2 className="text-2xl font-bold text-gray-800">No Active Deliveries 🚚</h2>
          <p className="text-gray-500 mb-5 ">Stay Online to get new Deliveries</p>
          <div className="bg-white space-y-4 border rounded-xl w-full shadow-xl p-6">
            <h2 className="mb-2 font-medium text-yellow-700">Today Performance</h2>
            <ChartLineLabel chartData={todayEarning} />
            <p className="text-lg font-bold text-yellow-700 mt-4">{earning || 0} Earning Today</p>
            <Button
              onClick={() => window.location.reload()}
              className="w-full text-white cursor-pointer transition-all active:scale-95 hover:scale-105 duration-300 "
            >
              Refresh Earnings
            </Button>
          </div>
        </div>
      </div>
    )
  }
  return (
    <div className="w-full min-h-screen bg-transparent p-4 ">
      <div className="max-w-3xl space-y-4 mx-auto">
        <h2 className="text-2xl font-bold ">Delivery Assignments</h2>
        {data?.map((item: CustomIDeliveryAssignment) => (
          <AssignmentCard
            key={item?._id?.toString()}
            handleReject={handleReject}
            loadingAccept={pending}
            handleAccept={handleAccept}
            assignment={item}
          />
        ))}
      </div>
    </div>
  )
}

export default DeliveryBoyDashBoard
