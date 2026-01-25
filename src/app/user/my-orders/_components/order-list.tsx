/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { IOrder } from '@/models/order.model'
import { PackageSearch } from 'lucide-react'
import React, { useEffect } from 'react'
import OrderCard from './order-card'
import { motion } from 'framer-motion'
import { OrderSkeleton } from './order-skeleton'
import { useOrders } from '@/services/orders/use-orders-queris'
import { getSocket } from '@/lib/socket'
import { useQueryClient } from '@tanstack/react-query'

const OrderList = () => {
  const { data, isLoading } = useOrders()

  const queryClient = useQueryClient()

  useEffect((): any => {
    const socket = getSocket()
    socket?.on('order-status-update', (data: any) => {
      const { orderId, status } = data
      queryClient.setQueryData(['orders'], (oldData: any[] | undefined) => {
        if (!oldData) return oldData
        return oldData.map((o) => (o._id === orderId ? { ...o, status } : o))
      })
    })
    socket?.on('order-assigned', ({ orderId, assignedDeliveryBoy }) => {
      queryClient.setQueryData(['orders'], (oldData: any[] | undefined) => {
        if (!oldData) return oldData
        return oldData.map((o) => (o._id === orderId ? { ...o, assignedDeliveryBoy } : o))
      })
    })
    return () => {
      socket?.off('order-status-update')
      socket?.off('order-assigned')
    }
  }, [])

  if (isLoading) {
    return (
      <div className="mt-4 space-y-6">
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <OrderSkeleton key={i} />
          ))}
        </div>
      </div>
    )
  }

  return (
    <div>
      {!data?.length ? (
        <div className="pt-20 flex flex-col items-center text-center gap-4">
          <PackageSearch className="size-[70px] text-yellow-600 dark:text-yellow-400" />

          <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
            No orders found
          </h2>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            Start shopping to see your orders
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-6">
          {data.map((order: IOrder) => (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              key={order._id.toString()}
            >
              <OrderCard order={order} />
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}

export default OrderList
