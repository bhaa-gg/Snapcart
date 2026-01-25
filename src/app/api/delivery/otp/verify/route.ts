import { OrderStatus } from '@/lib/constants'
import DbConnect from '@/lib/db'
import emitEventHandler from '@/lib/emitEventHandler'
import DeliveryAssignmentModel from '@/models/deliveryAssignment'
import OrderModel, { IOrder } from '@/models/order.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { orderId, otp } = await req.json()

    if (!orderId || !otp)
      return NextResponse.json({ message: 'Order Id or Otp not found' }, { status: 404 })

    const order: IOrder | null = await OrderModel.findOneAndUpdate(
      {
        _id: orderId,
        deliveryOpt: otp,
      },
      {
        status: OrderStatus.DELIVERED,
        deliveryOptVerification: true,
        deliveryOpt: null,
        IsPaid: true,
        deliveredAt: new Date(),
      },
      { new: true },
    )

    if (!order)
      return NextResponse.json({ message: 'Order not found or Otp not matched' }, { status: 404 })

    await emitEventHandler('order-status-update', { orderId: order._id, status: order.status })

    await DeliveryAssignmentModel.updateOne(
      { order: order._id },
      {
        $set: { status: OrderStatus.COMPLETED, assignedTo: null },
        broadCastTo: [],
      },
    )

    return NextResponse.json({ message: 'Delivery completed' }, { status: 200 })
  } catch (error) {
    console.log(`Err Send Otp ${error}`)
    return NextResponse.json({ message: `Err in verifying Otp ${error}` }, { status: 500 })
  }
}
