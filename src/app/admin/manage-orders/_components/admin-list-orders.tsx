import { IOrder } from '@/models/order.model'
import { useAdminOrders } from '@/services/admin/orders/use-orders-queris'
import { PackageSearch } from 'lucide-react'
import React from 'react'
import AdminOrderCard from './admin-order-card'

const AdminListOrders = () => {
  const { data } = useAdminOrders()
  console.log({ data })

  return (
    <div className="space-y-8 max-w-6xl mx-auto px-4 pt-24 pb-16">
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
        <div className="mt-4 space-y-10">
          {data.map((order: IOrder) => (
            <AdminOrderCard key={order._id.toString()} order={order} />
          ))}
        </div>
      )}
    </div>
  )
}

export default AdminListOrders
