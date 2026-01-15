import { NextAuthConfig } from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import DbConnect from './db'
import UserModel from '@/models/user.model'
import { compareSync } from 'bcryptjs'
import { Roles } from './constants'
import Google from 'next-auth/providers/google'

export const authOptions: NextAuthConfig = {
  providers: [
    Credentials({
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(cred, req) {
        await DbConnect()
        const email = cred.email
        const password = cred.password as string
        const user = await UserModel.findOne({ email })
        if (!user || !compareSync(password, user.password))
          throw new Error('Check Email or Password')
        return {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        } as any
      },
    }),
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider == 'google') {
        await DbConnect()
        const userExist = await UserModel.findOne({ email: user?.email })
        if (!userExist) {
          await UserModel.create({
            name: user?.name,
            email: user?.email,
            image: user?.image,
            role: Roles.USER,
            provider: 'google',
          })
        }

        user.id = userExist._id.toString()
        user.role = userExist.role
      }
      return true
    },
    jwt({ token, user, trigger, session }) {
      if (user) {
        token.id = user.id
        token.name = user.name
        token.email = user.email
        token.role = user.role || Roles.USER
      }
      if (trigger == 'update') {
        token.role = session.role
      }
      return token
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string
        session.user.name = token.name as string
        session.user.email = token.email as string
        session.user.role = token.role as Roles
      }
      return session
    },
  },
  pages: {
    signIn: '/login',
    error: '/login',
  },
  session: {
    strategy: 'jwt',
    maxAge: 10 * 24 * 60 * 60 * 1000,
  },
  secret: process.env.AUTH_SECRET,
}
