import DbConnect from '@/lib/db'
import OrderModel from '@/models/order.model'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(req: NextRequest, context: { params: Promise<{ orderId: string }> }) {
  try {
    await DbConnect()
    const { orderId } = await context.params
    const order = await OrderModel.findById(orderId).populate('assignedDeliveryBoy')
    if (!order) return NextResponse.json({ message: 'Order not found' }, { status: 404 })
    return NextResponse.json({ message: 'Order found successfully', order }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: `Get Order By Id Failed ${error}` }, { status: 500 })
  }
}
