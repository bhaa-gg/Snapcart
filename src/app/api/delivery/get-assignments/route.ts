import { auth } from '@/auth'
import { OrderStatus } from '@/lib/constants'
import DbConnect from '@/lib/db'
import DeliveryAssignmentModel from '@/models/deliveryAssignment'

import { NextResponse } from 'next/server'

export async function GET() {
  try {
    await DbConnect()
    const session = await auth()
    const assignments = await DeliveryAssignmentModel.find({
      broadCastTo: session?.user?.id,
      status: OrderStatus.BROADCAST,
    }).populate('order')
    
    if (!assignments.length)
      return NextResponse.json({ message: 'assignments not found' }, { status: 404 })
    return NextResponse.json(
      { message: 'assignments found successfully', assignments },
      { status: 200 },
    )
  } catch (error) {
    console.log('error', error)
    return NextResponse.json({ message: 'error in get assignments ' + error }, { status: 500 })
  }
}
