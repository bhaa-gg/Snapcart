import DbConnect from '@/lib/db'
import groceryModel from '@/models/grocery.model'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    await DbConnect()
    const groceries = await groceryModel.find({})
    return NextResponse.json(
      { message: 'Groceries found successfully', groceries },
      { status: 200 },
    )
  } catch (error) {
    console.log(`get grocery error ${error}`)
    return NextResponse.json({ message: `get grocery error ${error}` }, { status: 500 })
  }
}
