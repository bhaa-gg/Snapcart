import { v2 as cloudinary } from 'cloudinary'
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
})
export const UploadCloudinary = async (file: Blob): Promise<string | null> => {
  if (!file) return null

  try {
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    return await new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        { resource_type: 'auto' },
        (err, res) => {
          if (err) return reject(err)
          resolve(res?.secure_url ?? null)
        },
      )

      uploadStream.end(buffer)
    })
  } catch (error) {
    console.error('Cloudinary upload error:', error)
    return null
  }
}


export const UploadCloudinaryNew = async (file: Blob, groceryId: string): Promise<string | null> => {
  if (!file) return null

  const arrayBuffer = await file.arrayBuffer()
  const buffer = Buffer.from(arrayBuffer)

  return await new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: `${process.env.NEXT_PUBLIC_CLOUDINARY_FOLDER_NAME}/${groceryId}`,
        overwrite: true,
        resource_type: 'image',
      },
      (err, res) => {
        if (err) return reject(err)
        resolve(res?.secure_url ?? null)
      },
    )

    uploadStream.end(buffer)
  })



}

export const deleteGroceryImages = async (groceryId: string) => {
  const folderPath = `snapcartProds/${groceryId}`

  await cloudinary.api.delete_resources_by_prefix(folderPath)

  await cloudinary.api.delete_folder(folderPath)
}

