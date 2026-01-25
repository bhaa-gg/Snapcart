import { OTP_TEMPLATE } from '@/lib/constants'
import DbConnect from '@/lib/db'
import { SendMail } from '@/lib/mailer'
import OrderModel, { IOrder } from '@/models/order.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { orderId } = await req.json()
    const order: IOrder | null = await OrderModel.findById(orderId).populate('user')
    if (!order) return NextResponse.json({ message: 'Order not found' }, { status: 404 })

    const otp = Math.floor(1000 + Math.random() * 9000).toString()
    order.deliveryOpt = otp
    await order.save()
    const html = OTP_TEMPLATE(otp)
    await SendMail({
      to: order.user.email,
      subject: 'Snapcart Delivery OTP',
      html
    })
    return NextResponse.json({ message: 'Otp sent successfully' }, { status: 200 })
  } catch (error) {
    console.log(`Err Send Otp ${error}`)
    return NextResponse.json({ message: `Err Send Otp ${error}` }, { status: 500 })
  }
}
