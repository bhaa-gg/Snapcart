import { z } from 'zod'

export const RegisterSchema = z.object({
  name: z.string().min(2, {
    message: 'Username must be at least 2 characters.',
  }),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type IRegisterSchema = z.infer<typeof RegisterSchema>

export const RegisterSchemaDefaultValues: IRegisterSchema = {
  name: '',
  email: '',
  password: '',
}
