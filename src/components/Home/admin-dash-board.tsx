import React from 'react'
import AdminDashBoardClients from './admin-dash-board-clients'
import DbConnect from '@/lib/db'
import OrderModel, { IOrder } from '@/models/order.model'
import UserModel, { IUser } from '@/models/user.model'
import groceryModel, { IGrocery } from '@/models/grocery.model'
import { AdminStatus, CharData, OrderStatus, Roles } from '@/lib/constants'
import { DollarSign, Package, Truck, Users } from 'lucide-react'

const AdminDashBoard = async () => {
  await DbConnect()

  // 🔹 Fetch data in parallel
  const [orders, users, groceries]: [IOrder[], IUser[], IGrocery[]] = await Promise.all([
    OrderModel.find({}),
    UserModel.find({ role: Roles.USER }),
    groceryModel.find({}),
  ])

  // 🔹 Date helpers
  const today = new Date()
  const startOfToday = new Date(today.setHours(0, 0, 0, 0))

  const last7Days = new Date()
  last7Days.setDate(last7Days.getDate() - 6)
  last7Days.setHours(0, 0, 0, 0)

  // 🔹 Statistics
  let pendingDelivery = 0
  let totalRevenue = 0
  let todayRevenue = 0
  let last7DaysRevenue = 0

  orders.forEach((order) => {
    totalRevenue += order.totalAmount

    const createdAt = new Date(order.createdAt)

    if (order.status === OrderStatus.PENDING) {
      pendingDelivery++
    }

    if (createdAt >= startOfToday) {
      todayRevenue += order.totalAmount
    }

    if (createdAt >= last7Days) {
      last7DaysRevenue += order.totalAmount
    }
  })

  const charData: CharData[] = Array.from({ length: 7 }, (_, i) => {
    const date = new Date()
    date.setDate(date.getDate() - i)
    date.setHours(0, 0, 0, 0)

    const nextDay = new Date(date)
    nextDay.setDate(nextDay.getDate() + 1)

    const ordersCount = orders.filter((order) => {
      const createdAt = new Date(order.createdAt)
      return createdAt >= date && createdAt < nextDay
    }).length

    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      orders: ordersCount,
    }
  }).reverse()

  const status: AdminStatus[] = [
    {
      title: 'Pending Delivery',
      value: pendingDelivery,
      icon: <Package className="size-6 text-yellow-700" />,
    },
    {
      title: 'Total Customers',
      value: users.length,
      icon: <Users className="size-6 text-yellow-700" />,
    },
    {
      title: 'Total Orders',
      value: orders.length,
      icon: <Truck className="size-6 text-yellow-700" />,
    },
    {
      title: 'Total Revenue',
      value: totalRevenue,
      icon: <DollarSign className="size-6 text-yellow-700" />,
    },
  ]

  return (
    <AdminDashBoardClients
      earnings={{
        today: todayRevenue,
        last7Days: last7DaysRevenue,
        total: totalRevenue,
      }}
      status={status}
      charData={charData}

    />
  )
}

export default AdminDashBoard
