import React from 'react'
import DeliveryBoyDashBoard from './deliveryBoy-dash-board'
import DbConnect from '@/lib/db'
import { auth } from '@/auth'
import OrderModel from '@/models/order.model'

const DeliveryBoy = async () => {
  await DbConnect()
  const session = await auth()
  const DeliveryBoyId = session?.user?.id
  const orders = await OrderModel.find({
    assignedDeliveryBoy: DeliveryBoyId,
    deliveryOptVerification: true,
  })
  
  

  const today = new Date().toDateString()
  const todayOrders = orders.filter(
    (order) => new Date(order.createdAt).toDateString() === today,
  ).length
  const todayEarnings = todayOrders * 40

  return (
    <>
      <DeliveryBoyDashBoard earning={todayEarnings} />
    </>
  )
}

export default DeliveryBoy
