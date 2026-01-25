/* eslint-disable @typescript-eslint/no-explicit-any */
import { IOrder } from '@/models/order.model'
import { useAdminOrders } from '@/services/admin/orders/use-orders-queris'
import { PackageSearch } from 'lucide-react'
import React, { useEffect } from 'react'
import AdminOrderCard from './admin-order-card'
import { OrderStatus } from '@/lib/constants'
import axios from 'axios'
import { toast } from 'sonner'
import { useQueryClient } from '@tanstack/react-query'
import { getSocket } from '@/lib/socket'

const AdminListOrders = () => {
  const { data, isLoading } = useAdminOrders()

  const queryClient = useQueryClient()

  const handleChangeStatus = async (orderId: string, status: OrderStatus) => {
    if (status == OrderStatus.DELIVERED || status == OrderStatus.PENDING) {
      toast.error('You Can Change To This Status', { position: 'top-center' })
      return
    }
    await axios
      .post(`/api/admin/update-order-status/${orderId}`, { status })
      .then((res) => {
        console.log({ res: res.data })
        toast.success(res.data.message, { position: 'top-center' })
        queryClient.invalidateQueries({ queryKey: ['orders-admin'] })
      })
      .catch((err) => {
        console.log(err)
        toast.error(err.response.data.message, { position: 'top-center' })
      })
  }

  useEffect((): any => {
    const socket = getSocket()
    socket?.on('order-status-update', (data: any) => {
      const { orderId, status } = data

      queryClient.setQueryData(['orders-admin'], (oldData: any[] | undefined) => {
        if (!oldData) return oldData
        return oldData.map((o) => (o._id === orderId ? { ...o, status } : o))
      })
    })
    socket?.on('new-order', (data) => {
      console.log(data)
      queryClient.setQueryData(['orders-admin'], (oldData: any[] | undefined) => {
        return [data, ...(oldData ?? [])]
      })
    })
    socket?.on('order-assigned', ({ orderId, assignedDeliveryBoy }) => {
      queryClient.setQueryData(['orders-admin'], (oldData: any[] | undefined) => {
        if (!oldData) return oldData
        return oldData.map((o) => (o._id === orderId ? { ...o, assignedDeliveryBoy } : o))
      })
    })

    return () => {
      socket?.off('new-order')
      socket?.off('order-assigned')
      socket?.off('order-status-update')
    }
  }, [])

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 pt-24 pb-16">
      {isLoading ? (
        <OrderCardSkeleton />
      ) : (
        <div className="mt-4 space-y-10">
          {data?.length ? (
            data.map((order: IOrder) => (
              <AdminOrderCard
                key={order._id.toString()}
                handleChangeStatus={handleChangeStatus}
                order={order}
              />
            ))
          ) : (
            <div className="pt-20 flex flex-col items-center text-center gap-4">
              <PackageSearch className="size-[70px] text-yellow-600 dark:text-yellow-400" />

              <h2 className="text-xl font-semibold text-gray-700 dark:text-gray-200">
                No orders found
              </h2>

              <p className="text-sm text-gray-500 dark:text-gray-400">
                Start shopping to see your orders
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default AdminListOrders

function OrderCardSkeleton() {
  return (
    <div
      className="
        animate-pulse
        border border-gray-100 dark:border-zinc-800
        rounded-2xl
        bg-white dark:bg-zinc-900
        shadow-md
        p-6 space-y-4
      "
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:justify-between gap-4">
        <div className="space-y-3 flex-1">
          <div className="h-5 w-40 rounded bg-gray-200 dark:bg-zinc-700" />
          <div className="h-4 w-20 rounded-full bg-gray-200 dark:bg-zinc-700" />
          <div className="h-4 w-32 rounded bg-gray-200 dark:bg-zinc-700" />

          {/* Address */}
          <div className="mt-3 space-y-2">
            <div className="h-4 w-48 rounded bg-gray-200 dark:bg-zinc-700" />
            <div className="h-4 w-40 rounded bg-gray-200 dark:bg-zinc-700" />
            <div className="h-4 w-64 rounded bg-gray-200 dark:bg-zinc-700" />
          </div>

          {/* Payment */}
          <div className="h-4 w-44 rounded bg-gray-200 dark:bg-zinc-700 mt-3" />
        </div>

        {/* Status & select */}
        <div className="flex flex-col items-start md:items-end gap-3">
          <div className="h-4 w-24 rounded-full bg-gray-200 dark:bg-zinc-700" />
          <div className="h-10 w-[180px] rounded-lg bg-gray-200 dark:bg-zinc-700" />
        </div>
      </div>

     

    

      {/* Footer */}
      <div className="border-t border-gray-200 dark:border-zinc-800 pt-3 flex justify-between">
        <div className="h-4 w-40 rounded bg-gray-200 dark:bg-zinc-700" />
        <div className="h-4 w-24 rounded bg-gray-200 dark:bg-zinc-700" />
      </div>
    </div>
  )
}
