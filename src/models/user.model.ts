import { Roles } from '@/lib/constants'
import mongoose, { Document, model, Schema } from 'mongoose'

export interface IUser extends Document {
  name: string
  email: string
  password?: string
  role: Roles
  mobile?: string
  image?: string
  provider?: string
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: false },
    role: { type: String, required: false, default: Roles.USER, enum: Object.values(Roles) },
    mobile: { type: String },
    image: { type: String, required: false },
    provider: { type: String, required: false, default: 'credential' },
  },
  { timestamps: true, versionKey: false },
)

const UserModel = mongoose.models.User || model<IUser>('User', userSchema)
export default UserModel
