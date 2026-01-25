import { OrderStatus, PaymentMethods, Units } from '@/lib/constants'
import mongoose, { Document, model, Schema } from 'mongoose'
import { IUser } from './user.model'

export interface IOrderItem {
  grocery: mongoose.Types.ObjectId
  name: string
  unit: Units
  image?: string
  quantity: number
  price: string
}

export interface IOrder extends Document {
  user: IUser
  items: IOrderItem[]
  totalAmount: number
  paymentMethod: PaymentMethods
  address: {
    fullName: string
    mobile: string
    city: string
    state: string
    pinCode: string
    fullAddress: string
    lat?: number
    lng?: number
  }
  assignedDeliveryBoy?: IUser
  assignment?: mongoose.Types.ObjectId
  status: OrderStatus
  IsPaid: boolean
  createdAt: Date
  deliveryOpt?: string | null
  deliveryOptVerification: boolean
  deliveredAt: Date
}

const OrderSchema = new Schema<IOrder>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    items: [
      {
        grocery: { type: Schema.Types.ObjectId, ref: 'Grocery', required: true },
        quantity: { type: Number, required: true },
        name: { type: String, required: true },
        unit: { type: String, required: true, enum: Object.values(Units) },
        image: { type: String, required: false },
        price: { type: String, required: true },
      },
    ],

    totalAmount: { type: Number, required: true },
    IsPaid: { type: Boolean, default: false },
    paymentMethod: {
      type: String,
      required: true,
      enum: Object.values(PaymentMethods),
      default: PaymentMethods.COD,
    },
    address: {
      fullName: { type: String, required: true },
      mobile: { type: String, required: true },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pinCode: { type: String, required: true },
      fullAddress: { type: String, required: true },
      lat: { type: Number },
      lng: { type: Number },
    },
    status: {
      type: String,
      required: true,
      enum: Object.values(OrderStatus),
      default: OrderStatus.PENDING,
    },
    assignment: { type: Schema.Types.ObjectId, ref: 'DeliveryAssignment', default: null },
    assignedDeliveryBoy: { type: Schema.Types.ObjectId, ref: 'User' },
    deliveryOpt: { type: String, default: null },
    deliveryOptVerification: { type: Boolean, default: false },
    deliveredAt: { type: Date },
  },
  { timestamps: true, versionKey: false },
)

const OrderModel = mongoose.models.Order || model<IOrder>('Order', OrderSchema)
export default OrderModel
