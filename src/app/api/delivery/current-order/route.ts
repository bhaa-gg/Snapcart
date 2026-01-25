import { auth } from '@/auth'
import { OrderStatus } from '@/lib/constants'
import DbConnect from '@/lib/db'
import DeliveryAssignmentModel from '@/models/deliveryAssignment'
import { NextResponse } from 'next/server'
export async function GET() {
  try {
    await DbConnect()
    const session = await auth()

    const deliveryId = session?.user?.id
    const activeAssignment = await DeliveryAssignmentModel.findOne({
      assignedTo: deliveryId,
      status: OrderStatus.ASSIGNED,
    })
      .populate({
        path: 'order',
        populate: {
          path: 'address',
        },
      })
      .lean()

    if (!activeAssignment)
      return NextResponse.json({ message: 'No active assignment found' }, { status: 404 })

    return NextResponse.json(
      { message: 'Current order found successfully', assignment: activeAssignment },
      { status: 200 },
    )
  } catch (error) {
    console.log(`Error in getting current order ${error}`)
    return NextResponse.json(
      { message: `Error in getting current order ${error}` },
      { status: 500 },
    )
  }
}
