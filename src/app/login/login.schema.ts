import { z } from 'zod'

export const LoginSchema = z.object({
  
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export type ILoginSchema = z.infer<typeof LoginSchema>

export const LoginSchemaDefaultValues: ILoginSchema = {
  email: '',
  password: '',
}
