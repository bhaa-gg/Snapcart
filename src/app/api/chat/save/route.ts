import DbConnect from '@/lib/db'
import MessageModel from '@/models/message.model'
import OrderModel from '@/models/order.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { senderId, roomId, text, time } = await req.json()
    const room = await OrderModel.findById(roomId)
    if (!room) return NextResponse.json({ message: 'Room not found' }, { status: 404 })

    const Message = await MessageModel.create({ senderId, roomId, text, time })
    
    return NextResponse.json({ message: 'Message saved successfully', Message }, { status: 200 })
  } catch (error) {
    console.log(`save Message error ${error}`)
    return NextResponse.json({ message: `Err In Create Chat Room ${error}` }, { status: 500 })
  }
}
