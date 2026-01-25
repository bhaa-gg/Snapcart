import { auth } from '@/auth'
import { UploadCloudinary, UploadCloudinaryNew } from '@/lib/cloudinary'
import { Roles } from '@/lib/constants'
import DbConnect from '@/lib/db'
import { GrocerySchema } from '@/lib/schemas/grocery.schema'
import groceryModel from '@/models/grocery.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()

    const session = await auth()
    if (session?.user?.role !== Roles.ADMIN) {
      return NextResponse.json({ message: 'Unauthorized Access' }, { status: 401 })
    }

    const formData = await req.formData()
    const groceryId = formData.get('groceryId')
    if (!groceryId) return NextResponse.json({ message: 'Grocery Id Required' }, { status: 400 })

    const data = {
      name: formData.get('name'),
      category: formData.get('category'),
      price: formData.get('price'),
      unit: formData.get('unit'),
      image: formData.get('image'),
    }

    const validateData = GrocerySchema.safeParse(data)

    if (!validateData.success) {
      return NextResponse.json(
        { errors: validateData.error.flatten().fieldErrors },
        { status: 400 },
      )
    }

    const { name, category, price, unit, image } = validateData.data

    let imageUrl: string | null = null
    if (image && typeof image !== 'string') {
      imageUrl = await UploadCloudinaryNew(image, groceryId.toString())
      if (!imageUrl) return NextResponse.json({ message: 'Image upload failed' }, { status: 500 })
    }

    const Grocery = await groceryModel.findByIdAndUpdate(groceryId, {
      name,
      category,
      price: Number(price),
      unit,
      image: imageUrl ?? data.image,
    })

    return NextResponse.json({ message: 'Grocery Updated successfully', Grocery }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: 'Error in Update grocery' }, { status: 500 })
  }
}
