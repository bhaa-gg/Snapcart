import DbConnect from '@/lib/db'
import UserModel, { IUser } from '@/models/user.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { userId, location } = await req.json()
    if (!location || !userId)
      return NextResponse.json({ message: 'missing userId or location' }, { status: 404 })
    const user: IUser | null = await UserModel.findByIdAndUpdate(
      userId,
      {
        Location: location,
      },
      { new: true },
    )

    if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 })
    return NextResponse.json({ message: 'location updated successfully' }, { status: 200 })
  } catch (error) {
    console.log(`Socket Connect Error ${error}`)
    return NextResponse.json({ message: `Error in updating location ${error}` }, { status: 500 })
  }
}
