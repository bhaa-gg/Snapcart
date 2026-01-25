import DbConnect from '@/lib/db'
import MessageModel from '@/models/message.model'
import OrderModel from '@/models/order.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { roomId } = await req.json()
    const room = await OrderModel.findById(roomId)
    if (!room) return NextResponse.json({ message: 'Room not found' }, { status: 404 })

    const messages = await MessageModel.find({ roomId })
    if (!messages) return NextResponse.json({ message: 'Message not found' }, { status: 404 })

    return NextResponse.json({ message: 'Message saved successfully', messages }, { status: 200 })
  } catch (error) {
    console.log(`save Message error ${error}`)
    return NextResponse.json({ message: `Err In Create Chat Room ${error}` }, { status: 500 })
  }
}
