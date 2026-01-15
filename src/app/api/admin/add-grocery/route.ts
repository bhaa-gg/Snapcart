import { auth } from '@/auth'
import { UploadCloudinary } from '@/lib/cloudinary'
import { Roles } from '@/lib/constants'
import DbConnect from '@/lib/db'
import { GrocerySchema } from '@/lib/schemas/grocery.schema'
import groceryModel from '@/models/grocery.model'
import { NextRequest, NextResponse } from 'next/server'

// export async function POST(req: NextRequest) {
//   try {
//     await DbConnect()
//     const session = await auth()
//     if (session?.user?.role !== Roles.ADMIN)
//       return NextResponse.json({ message: 'Unauthorized Access' }, { status: 401 })

//     const formaData = await req.formData()
//     const name = formaData.get('name') as string
//     const category = formaData.get('category') as string
//     const price = formaData.get('price') as string
//     const unit = formaData.get('unit') as string
//     const image = formaData.get('image') as Blob
//     const validateData = GrocerySchema.safeParse({
//       name,
//       category,
//       price,
//       unit,
//     })

//     if (!validateData.success) {
//       return NextResponse.json({ message: validateData.error.message }, { status: 400 })
//     }
//     let imageUrl
//     if (image) {
//       imageUrl = await UploadCloudinary(image)
//     }
//     const newGrocery = await groceryModel.create({
//       name,
//       category,
//       price,
//       unit,
//       image: imageUrl,
//     })

//     return NextResponse.json({ message: 'Grocery added successfully', newGrocery }, { status: 201 })
//   } catch (error) {
//     console.log(error)
//     return NextResponse.json({ message: 'Error in adding grocery', error }, { status: 500 })
//   }
// }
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

    let imageUrl: string | null = null
    if (image) {
      imageUrl = await UploadCloudinary(image)
      if (!imageUrl) return NextResponse.json({ message: 'Image upload failed' }, { status: 500 })
    }

    const newGrocery = await groceryModel.create({
      name,
      category,
      price: Number(price),
      unit,
      image: imageUrl,
    })

    return NextResponse.json({ message: 'Grocery added successfully', newGrocery }, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: 'Error in adding grocery' }, { status: 500 })
  }
}
