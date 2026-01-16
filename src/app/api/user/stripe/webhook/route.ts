import { OrderStatus } from '@/lib/constants'
import DbConnect from '@/lib/db'
import OrderModel from '@/models/order.model'
import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export async function POST(req: NextRequest) {
  const sig = req.headers.get('stripe-signature')!
  const body = await req.text()
  let event: Stripe.Event
  try {
    event = stripe.webhooks.constructEvent(body, sig!, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: `Stripe Webhook Error ${error}` }, { status: 500 })
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session
    await DbConnect()
    const orderId = session?.metadata?.orderId
    await OrderModel.findByIdAndUpdate(orderId, { IsPaid: true })
    return NextResponse.json({ received: true }, { status: 200 })
  }
  // if user click back btn not completed payment
  //   else if (event.type === 'checkout.session.expired') {
  //     const session = event.data.object as Stripe.Checkout.Session
  //     await DbConnect()
  //     const orderId = session?.metadata?.orderId
  //     await OrderModel.findByIdAndUpdate(orderId, { IsPaid: false, status: OrderStatus.CANCELLED })
  //     return NextResponse.json({ received: true }, { status: 200 })
  //   }
}
