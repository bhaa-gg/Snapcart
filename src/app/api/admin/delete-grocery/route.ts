import { auth } from '@/auth'
import { deleteGroceryImages } from '@/lib/cloudinary'
import { Roles } from '@/lib/constants'
import DbConnect from '@/lib/db'
import groceryModel from '@/models/grocery.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()

    const session = await auth()
    if (session?.user?.role !== Roles.ADMIN) {
      return NextResponse.json({ message: 'Unauthorized Access' }, { status: 401 })
    }

    const { groceryId } = await req.json()
    if (!groceryId) return NextResponse.json({ message: 'Grocery Id Is Required' }, { status: 404 })

    const Grocery = await groceryModel.findByIdAndDelete(groceryId)
    await deleteGroceryImages(groceryId)
    return NextResponse.json({ message: 'Grocery Deleted successfully', Grocery }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: 'Error In Delete Grocery' }, { status: 500 })
  }
}
