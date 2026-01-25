import { auth } from '@/auth'
import DbConnect from '@/lib/db'
import CartModel, { ICartModel } from '@/models/cart.model'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    await DbConnect()
    const session = await auth()
    let cart: ICartModel | null = await CartModel.findOne({ userId: session?.user?.id }).populate(
      'cartData._id',
    )
    if (!cart) {
      cart = await CartModel.create({ userId: session?.user?.id })
    }
    return NextResponse.json({ message: 'Get Cart successfully', cart }, { status: 200 })
  } catch (error) {
    console.error(`Get Cart Failed ${error}`)
    return NextResponse.json({ message: `Get Cart Failed ${error}` }, { status: 500 })
  }
}
