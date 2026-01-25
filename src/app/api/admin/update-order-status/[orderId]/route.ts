import { OrderStatus, Roles } from '@/lib/constants'
import DbConnect from '@/lib/db'
import emitEventHandler from '@/lib/emitEventHandler'
import DeliveryAssignmentModel from '@/models/deliveryAssignment'
import OrderModel, { IOrder } from '@/models/order.model'
import UserModel, { IUser } from '@/models/user.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest, context: { params: Promise<{ orderId: string }> }) {
  try {
    await DbConnect()
    const { orderId } = await context.params
    const { status } = await req.json()

    const order: IOrder | null = await OrderModel.findById(orderId).populate('user')

    if (!order) {
      return NextResponse.json({ message: 'Order not found' }, { status: 404 })
    }
    order.status = status
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let availableDeliveryPayload: any[] = []
    if (order.status === OrderStatus.OUTFORDELIVERY || !order.assignment) {
      const { lat, lng } = order.address

      const nearByDeliveryBoys = await UserModel.find({
        role: Roles.DELIVERYBOY,
        Location: {
          $near: {
            $geometry: {
              type: 'Point',
              coordinates: [Number(lng), Number(lat)],
            },
            $maxDistance: 10000,
          },
        },
      })
      const nearByIds = nearByDeliveryBoys.map((deliveryBoy) => deliveryBoy._id)
      const busyIds = await DeliveryAssignmentModel.find({
        assignedTo: { $in: nearByIds },
        status: { $nin: [OrderStatus.BROADCAST, OrderStatus.COMPLETED] },
      }).distinct('assignedTo')

      const busyIdSet = new Set(busyIds.map((id) => String(id)))
      const availableDeliveryBoy = nearByDeliveryBoys.filter(
        (b) => !busyIdSet.has(b._id.toString()),
      )
      const candidate = availableDeliveryBoy.map((b) => b._id)
      if (!candidate.length) {
        await order.save()
        await emitEventHandler('order-status-update', { orderId: order._id, status: order.status })

        return NextResponse.json({ message: 'No delivery boy available', order }, { status: 200 })
      }
      const deliveryAssignment = await DeliveryAssignmentModel.create({
        order: order._id,
        broadCastTo: candidate,
        status: OrderStatus.BROADCAST,
      })

      await deliveryAssignment.populate('order')
      for (const boyId of candidate) {
        const boy: IUser | null = await UserModel.findById(boyId)
        if (boy && boy.socketId) {
          await emitEventHandler('new-assignment', deliveryAssignment, boy.socketId)
        }
      }

      order.assignment = deliveryAssignment._id
      availableDeliveryPayload = availableDeliveryBoy.map((b) => ({
        id: b._id,
        name: b.name,
        mobile: b.mobile,
        lat: b.Location.coordinates[1],
        lng: b.Location.coordinates[0],
      }))
      await deliveryAssignment.populate('order')
    }

    await order.save()
    await order.populate('user')
    await emitEventHandler('order-status-update', { orderId: order._id, status: order.status })

    return NextResponse.json(
      {
        message: 'Order status updated successfully',
        assignment: order?.assignment?._id,
        availableBoys: availableDeliveryPayload,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error('Error updating order status:', error)
    return NextResponse.json({ message: `Place Order Error ${error}` }, { status: 500 })
  }
}
