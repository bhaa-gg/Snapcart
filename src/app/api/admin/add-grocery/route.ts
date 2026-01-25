import { auth } from '@/auth'
import { UploadCloudinary, UploadCloudinaryNew } from '@/lib/cloudinary'
import { Roles } from '@/lib/constants'
import DbConnect from '@/lib/db'
import { GrocerySchema } from '@/lib/schemas/grocery.schema'
import groceryModel, { IGrocery } from '@/models/grocery.model'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    await DbConnect()

    const session = await auth()
    if (session?.user?.role !== Roles.ADMIN) {
      return NextResponse.json({ message: 'Unauthorized Access' }, { status: 401 })
    }

    const formData = await req.formData()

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
    const newGrocery = new groceryModel({
      name,
      category,
      price: Number(price),
      unit,
    })

    if (image && typeof image !== 'string') {
      const imageUrl = await UploadCloudinaryNew(image, newGrocery._id.toString())

      if (!imageUrl) {
        return NextResponse.json({ message: 'Image upload failed' }, { status: 500 })
      }

      newGrocery.image = imageUrl
    }

    await newGrocery.save()

    return NextResponse.json({ message: 'Grocery added successfully', newGrocery }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: 'Error in adding grocery' }, { status: 500 })
  }
}
