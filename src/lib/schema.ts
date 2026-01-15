import z from 'zod'
import { Roles } from './constants'

export const EditRoleMobileSchema = z.object({
  mobile: z
    .string()
    // regex for mobile number egypt
    .regex(/^\+201[0-9]{9}$/),
  role: z.enum([...Object.values(Roles)]),
})

export type IEditRoleMobileSchema = z.infer<typeof EditRoleMobileSchema>

export const EditRoleMobileSchemaDefaultValues: IEditRoleMobileSchema = {
  mobile: '',
  role: Roles.USER,
}
