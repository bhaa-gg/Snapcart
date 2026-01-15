import { Roles } from './lib/constants'

declare module 'next-auth' {
  interface User {
    id: string
    name: string
    email: string
    role: Roles
  }
}
export {}
