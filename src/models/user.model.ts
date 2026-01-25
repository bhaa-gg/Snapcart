import { ILocation, LocationTypes, Roles } from '@/lib/constants'
import mongoose, { Document, model, Schema } from 'mongoose'
import { de } from 'zod/v4/locales'

export interface IUser extends Document {
  name: string
  email: string
  password?: string
  role: Roles
  mobile?: string
  image?: string
  provider?: string
  Location?: ILocation
  socketId?: string | null
  isOnline?: boolean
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
    Location: {
      type: {
        type: String,
        enum: Object.values(LocationTypes),
        default: LocationTypes.POINT,
      },
      coordinates: {
        type: [Number],
        default: [0, 0],
      },
    },
    socketId: {
      type: String,
      default: null,
    },
    isOnline: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true, versionKey: false },
)
userSchema.index({ Location: '2dsphere' })

const UserModel = mongoose.models.User || model<IUser>('User', userSchema)
export default UserModel
