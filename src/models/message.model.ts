import mongoose, { Document, models, model, Schema } from 'mongoose'

export interface IMessage extends Document {
  roomId: mongoose.Types.ObjectId
  senderId: mongoose.Types.ObjectId
  text: string
  time: string
}

const MessageSchema = new Schema<IMessage>(
  {
    roomId: { type: Schema.Types.ObjectId, ref: 'Order' },
    senderId: { type: Schema.Types.ObjectId, ref: 'User' },
    text: { type: String },
    time: { type: String },
  },
  { timestamps: true, versionKey: false },
)

const MessageModel = models.Message || model<IMessage>('Message', MessageSchema)
export default MessageModel
