import DbConnect from '@/lib/db'
import OrderModel from '@/models/order.model'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    await DbConnect()
  const orders = await OrderModel.find({})
    .populate('user assignedDeliveryBoy')
    .sort({ createdAt: -1 })
    return NextResponse.json({ message: 'Orders found successfully', orders }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: `Order not found ${error}` }, { status: 500 })
  }
}
