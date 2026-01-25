import { auth } from '@/auth'
import DbConnect from '@/lib/db'
import OrderModel from '@/models/order.model'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    await DbConnect()
    const session = await auth()

    const orders = await OrderModel.find({ user: session?.user?.id.toString() })
      .populate('user assignedDeliveryBoy')
      .sort({ createdAt: -1 })
    if (!orders || orders.length === 0) {
      return NextResponse.json({ message: 'No orders found', orders: [] }, { status: 404 })
    }
    return NextResponse.json({ message: 'Orders found successfully', orders }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: `Order not found ${error}` }, { status: 500 })
  }
}
