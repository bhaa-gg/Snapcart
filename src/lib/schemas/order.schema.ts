import { z } from 'zod'
import { PaymentMethods, Units } from '../constants'

export const OrderSchemaDb = z.object({
  userId: z.string(),
  items: z
    .array(
      z.object({
        grocery: z.string(),
        quantity: z.number(),
        name: z.string(),
        unit: z.enum(Object.values(Units)),
        image: z.string().optional(),
        price: z.string(),
      }),
    )
    .refine((items) => items.length > 0, { message: 'Items array cannot be empty' }),
  totalAmount: z.number(),
  paymentMethod: z.enum(Object.values(PaymentMethods)),
  address: z.object({
    fullName: z.string(),
    mobile: z.string(),
    city: z.string(),
    state: z.string(),
    pinCode: z.string(),
    fullAddress: z.string(),
    lat: z.number().optional(),
    lng: z.number().optional(),
  }),
})
