import { auth } from '@/auth'
import { OrderStatus } from '@/lib/constants'
import DbConnect from '@/lib/db'
import emitEventHandler from '@/lib/emitEventHandler'
import DeliveryAssignmentModel, { IDeliveryAssignment } from '@/models/deliveryAssignment'
import OrderModel, { IOrder } from '@/models/order.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  try {
    await DbConnect()
    const { id } = await context.params
    const session = await auth()
    const deliveryBoyId = session?.user?.id
    if (!deliveryBoyId) return NextResponse.json({ message: 'unauthorize' }, { status: 400 })

    const assignment: IDeliveryAssignment | null = await DeliveryAssignmentModel.findById(id)

    if (!assignment) return NextResponse.json({ message: 'assignment not found' }, { status: 404 })

    if (assignment.status !== OrderStatus.BROADCAST)
      return NextResponse.json({ message: 'assignment expired' }, { status: 404 })

    const alreadyAssigned: IDeliveryAssignment | null = await DeliveryAssignmentModel.findOne({
      assignedTo: deliveryBoyId,
      status: { $nin: [OrderStatus.BROADCAST, OrderStatus.COMPLETED] },
    })
    if (alreadyAssigned) return NextResponse.json({ message: 'already assigned' }, { status: 400 })

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    assignment.assignedTo = deliveryBoyId as any
    assignment.status = OrderStatus.ASSIGNED
    assignment.acceptedAt = new Date()
    await assignment.save()

    const order: IOrder | null = await OrderModel.findByIdAndUpdate(
      assignment.order,
      { assignedDeliveryBoy: deliveryBoyId },
      { new: true },
    ).populate('assignedDeliveryBoy')
    if (!order) return NextResponse.json({ message: 'order not found' }, { status: 404 })

    await emitEventHandler('order-assigned', {
      orderId: order._id,
      assignedDeliveryBoy: order.assignedDeliveryBoy,
    })

    await DeliveryAssignmentModel.updateMany(
      { _id: { $ne: assignment._id }, broadCastTo: deliveryBoyId, status: OrderStatus.BROADCAST },
      {
        $pull: { broadCastTo: deliveryBoyId },
      },
    )

    return NextResponse.json({ message: 'Order accepted successfully', order }, { status: 200 })
  } catch (error) {
    console.log(`Error In Accept Assignment ${error}`)
    return NextResponse.json({ message: `Error In Accept Assignment ${error}` }, { status: 500 })
  }
}
