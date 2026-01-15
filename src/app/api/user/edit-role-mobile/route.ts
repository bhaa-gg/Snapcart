import { auth } from '@/auth'
import DbConnect from '@/lib/db'
import UserModel from '@/models/user.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { role, mobile } = await req.json()

    const session = await auth()
    const user = await UserModel.findOneAndUpdate(
      { email: session?.user?.email },
      { role, mobile },
      { new: true },
    )

    if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 })
    return NextResponse.json({ message: 'User updated successfully', user }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ message: `Err In Update User ${error}` }, { status: 500 })
  }
}
