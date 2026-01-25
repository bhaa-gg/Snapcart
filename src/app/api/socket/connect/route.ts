import DbConnect from '@/lib/db'
import UserModel, { IUser } from '@/models/user.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { userId, socketId } = await req.json()
    const user: IUser | null = await UserModel.findByIdAndUpdate(
      userId,
      {
        socketId,
        isOnline: true,
      },
      { new: true },
    )

    if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 })
    return NextResponse.json({ message: 'User updated successfully', user }, { status: 200 })
  } catch (error) {
    console.log(`Socket Connect Error ${error}`)
    return NextResponse.json({ message: `Socket Connect Error ${error}` }, { status: 500 })
  }
}
