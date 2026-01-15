import { Categories, Units } from '@/lib/constants'
import { Document, models, model, Schema } from 'mongoose'

export interface IGrocery extends Document {
  name: string
  category: Categories
  price: string
  unit: Units
  image?: string
}

const grocerySchema = new Schema<IGrocery>(
  {
    name: { type: String, required: true },
    category: { type: String, required: true, enum: Object.values(Categories) },
    price: { type: String, required: true },
    unit: { type: String, required: true, enum: Object.values(Units) },
    image: { type: String, required: false },
  },
  { timestamps: true, versionKey: false },
)

const groceryModel = models.Grocery || model<IGrocery>('Grocery', grocerySchema)
export default groceryModel
