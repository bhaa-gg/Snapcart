import { OrderStatus } from '@/lib/constants'
import { Document, models, model, Schema } from 'mongoose'
import "./order.model"
export interface IDeliveryAssignment extends Document {
  order: Schema.Types.ObjectId
  broadCastTo: Schema.Types.ObjectId[] // send to
  assignedTo: Schema.Types.ObjectId | null // with who
  status: OrderStatus
  acceptedAt?: Date | null
  deliveredAt?: Date | null
}

const DeliveryAssignmentSchema = new Schema<IDeliveryAssignment>(
  {
    order: { type: Schema.Types.ObjectId, ref: 'Order', required: true },
    broadCastTo: [{ type: Schema.Types.ObjectId, ref: 'User', required: true }],
    assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
    status: {
      type: String,
      required: true,
      enum: Object.values(OrderStatus),
      default: OrderStatus.BROADCAST,
    },
    acceptedAt: { type: Date, required: false },
    deliveredAt: { type: Date, required: false },
  },
  { timestamps: true, versionKey: false },
)

const DeliveryAssignmentModel =
  models.DeliveryAssignment ||
  model<IDeliveryAssignment>('DeliveryAssignment', DeliveryAssignmentSchema)

export default DeliveryAssignmentModel
