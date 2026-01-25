import { Categories, Units } from '../constants'
import { z } from 'zod'

export const GrocerySchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),

  category: z.enum(Object.values(Categories), { message: 'Category is required' }),

  price: z.string().min(1, 'Price is required'),

  unit: z.enum(Object.values(Units), { message: 'Units is required' }),

  image: z.union([
    z.instanceof(Blob, { message: 'Image is required' }).refine((file) => file.size > 0, {
      message: 'Image cannot be empty',
    }),
    z.string(),
  ]),
})

export const GrocerySchemaUi = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),

  category: z
    .enum(Object.values(Categories))
    .nullable()
    .refine((val) => val !== null, {
      message: 'Category is required',
    }),

  price: z.string().min(1, 'Price is required'),

  unit: z
    .enum(Object.values(Units))
    .nullable()
    .refine((val) => val !== null, {
      message: 'Unit is required',
    }),

  image: z.custom<File[]>(),
})

export type IGrocerySchemaUi = z.infer<typeof GrocerySchemaUi>

export const GrocerySchemaUiDefaultValue: IGrocerySchemaUi = {
  name: '',
  category: null as unknown as Categories,
  price: '',
  unit: null as unknown as Units,
  image: [],
}
