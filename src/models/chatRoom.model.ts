import mongoose, { Document, models, model, Schema } from 'mongoose'

export interface IChatRoom extends Document {
  userId: mongoose.Types.ObjectId
  orderId: mongoose.Types.ObjectId
  deliveryBoyId: mongoose.Types.ObjectId
}

const ChatRoomSchema = new Schema<IChatRoom>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User' },
    orderId: { type: Schema.Types.ObjectId, ref: 'Order' },
    deliveryBoyId: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true, versionKey: false },
)

const ChatRoomModel = models.ChatRoom || model<IChatRoom>('ChatRoom', ChatRoomSchema)
export default ChatRoomModel


