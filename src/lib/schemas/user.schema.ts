import { z } from 'zod'
import { PaymentMethods } from '../constants'

export const UserCheckSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  mobile: z.string().regex(/^\+201[0-9]{9}$/),
  city: z.string().min(2, 'City must be at least 2 characters'),
  state: z.string().min(2, 'State must be at least 2 characters'),
  pinCode: z.string().min(2, 'Pin Code must be at least 2 characters'),
  fullAddress: z.string().min(2, 'Full Address must be at least 2 characters'),
  lat: z.number().optional(),
  lng: z.number().optional(),
  paymentMethod: z.enum(Object.values(PaymentMethods)),
})
export type IUserCheckSchema = z.infer<typeof UserCheckSchema>

export const UserCheckSchemaDefaultValues = ({
  fullName,
  mobile,
}: {
  fullName: string
  mobile: string
}): IUserCheckSchema => {
  return {
    fullName,
    mobile,
    city: '',
    state: '',
    pinCode: '',
    fullAddress: '',
    lat: undefined,
    lng: undefined,
    paymentMethod: PaymentMethods.COD,
  }
}
