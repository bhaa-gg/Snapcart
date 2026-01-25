import DbConnect from '@/lib/db'
import ChatRoomModel from '@/models/chatRoom.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { orderId, deliveryBoyId, userId } = await req.json()
    let room = await ChatRoomModel.findOne({ orderId })
    if (!room) {
      room = await ChatRoomModel.create({ orderId, deliveryBoyId, userId })
    }
    return NextResponse.json({ message: 'Chat Room Created Successfully', room }, { status: 200 })
  } catch (error) {
    console.log(`Err In Create Chat Room ${error}`)
    return NextResponse.json({ message: `Err In Create Chat Room ${error}` }, { status: 500 })
  }
}
