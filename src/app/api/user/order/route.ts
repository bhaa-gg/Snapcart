import DbConnect from '@/lib/db'
import emitEventHandler from '@/lib/emitEventHandler'
import { OrderSchemaDb } from '@/lib/schemas/order.schema'
import OrderModel from '@/models/order.model'
import UserModel, { IUser } from '@/models/user.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { userId, items, paymentMethod, address, totalAmount } = await req.json()

    const validateData = OrderSchemaDb.safeParse({
      userId,
      items,
      paymentMethod,
      address,
      totalAmount,
    })

    if (!validateData.success) {
      return NextResponse.json(
        { message: 'Invalid order data', errors: validateData.error.flatten().fieldErrors },
        { status: 400 },
      )
    }
    const user: IUser | null = await UserModel.findById(userId)
    if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 })

    const newOrder = await OrderModel.create({
      user: user._id,
      items,
      paymentMethod,
      address,
      totalAmount,
    })
    await emitEventHandler('new-order', newOrder)
    return NextResponse.json({ message: 'Order placed successfully', newOrder }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: `Place Order Error ${error}` }, { status: 500 })
  }
}
