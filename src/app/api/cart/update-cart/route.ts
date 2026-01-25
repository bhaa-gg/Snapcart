import { auth } from '@/auth'
import DbConnect from '@/lib/db'
import CartModel, { ICartModel } from '@/models/cart.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const session = await auth()
    const { cartData } = await req.json()

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const cartIds = cartData.cartData.map((item: any) => {
      return {
        _id: item._id,
        quantity: item.quantity,
      }
    })
    await CartModel.findOneAndUpdate(
      {
        userId: session?.user?.id,
      },
      {
        cartData: cartIds,
        subTotal: cartData.subTotal,
        finalTotal: cartData.finalTotal,
        deliveryFee: cartData.deliveryFee,
      },
    )
    return NextResponse.json({ message: 'Update Cart successfully' }, { status: 200 })
  } catch (error) {
    console.error(`Update Cart Failed ${error}`)
    return NextResponse.json({ message: `Update Cart Failed ${error}` }, { status: 500 })
  }
}
