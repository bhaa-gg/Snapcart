import DbConnect from '@/lib/db'
import { OrderSchemaDb } from '@/lib/schemas/order.schema'
import OrderModel from '@/models/order.model'
import UserModel from '@/models/user.model'
import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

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
    const user = await UserModel.findById(userId)
    if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 })

    const newOrder = await OrderModel.create({
      user: user._id,
      items,
      paymentMethod,
      address,
      totalAmount,
    })
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',  
      payment_method_types: ['card'],
      success_url: `${process.env.NEXT_BASE_URL}/user/order-success`,
      cancel_url: `${process.env.NEXT_BASE_URL}/user/order-cancel`,
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'SnapCart Order Payment',
            },
            unit_amount: totalAmount * 100,
          },
          quantity: 1,
        },
      ],
      metadata: { orderId: newOrder._id.toString() },
    })
    return NextResponse.json({ url: session.url }, { status: 200 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: `Place Order Error ${error}` }, { status: 500 })
  }
}
