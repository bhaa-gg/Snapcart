import { Roles } from '@/lib/constants'
import DbConnect from '@/lib/db'
import UserModel, { IUser } from '@/models/user.model'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    await DbConnect()
    const adminExists: IUser[] = await UserModel.find({ role: Roles.ADMIN })
    return NextResponse.json({ adminExist: adminExists.length > 0 }, { status: 200 })
  } catch (error) {
    console.log(error)
    return NextResponse.json({ message: `Order not found ${error}` }, { status: 500 })
  }
}
