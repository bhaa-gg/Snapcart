import DbConnect from '@/lib/db'
import UserModel from '@/models/user.model'
import { registerSchema } from '@/validators/user.schema'
import bcrypt from 'bcryptjs'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()
    const { name, email, password } = await req.json()

    const parsed = registerSchema.safeParse({
      email,
      name,
      password,
    })

    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          errors: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      )
    }

    const IsExists = await UserModel.findOne({ email })
    if (IsExists) return NextResponse.json({ message: 'User already exists' }, { status: 400 })

    const hashedPassword = await bcrypt.hash(password, +process.env.SALT!)

    const user = await UserModel.create({ name, email, password: hashedPassword })
    return NextResponse.json({ message: 'User created successfully', user }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ message: `Something went wrong ${error}` }, { status: 500 })
  }
}
