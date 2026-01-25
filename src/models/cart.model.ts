import mongoose, { Document, models, model, Schema } from 'mongoose'
import { IGrocery } from './grocery.model'

export interface ICart extends IGrocery {
  quantity: number
}

export interface ICartModel extends Document {
  userId: mongoose.Types.ObjectId
  cartData: { _id: mongoose.Types.ObjectId; quantity: number }[] | []
  subTotal: number
  finalTotal: number
  deliveryFee: number
}

const CartSchema = new Schema<ICartModel>(
  { 
    userId: { type: Schema.Types.ObjectId, ref: 'User' , unique: true},
    cartData: [
      {
        _id: { type: Schema.Types.ObjectId, ref: 'Grocery' },
        quantity: { type: Number },
      },
    ],
    subTotal: { type: Number, default: 0 },
    finalTotal: { type: Number, default: 40 },
    deliveryFee: { type: Number, default: 40 },
  },
  { timestamps: true, versionKey: false },
)

const CartModel = models.Cart || model<ICartModel>('Cart', CartSchema)
export default CartModel
