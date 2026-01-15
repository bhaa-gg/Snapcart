'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Key, Leaf, LogIn, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ControlledInput from '@/components/ui/controlled-input'

import { zodResolver } from '@hookform/resolvers/zod'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Form } from '@/components/ui/form'
import { ILoginSchema, LoginSchema, LoginSchemaDefaultValues } from './login.schema'
import Image from 'next/image'
import { toast } from 'sonner'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn, useSession } from 'next-auth/react'

const Login = () => {
  const router = useRouter()
  const session = useSession()

  console.log({ session })

  const form = useForm<ILoginSchema>({
    resolver: zodResolver(LoginSchema),
    defaultValues: LoginSchemaDefaultValues,
  })

  const HandleSubmit: SubmitHandler<ILoginSchema> = async (data: ILoginSchema) => {
    await signIn('credentials', {
      email: data.email,
      password: data.password,
    })
      .then((res) => {
        console.log(res)
        toast.error('login success', { position: 'top-center' })
      })
      .catch((err) => {
        console.log(err)

        toast.error(' Something went wrong', { position: 'top-center' })
      })
  }

  return (
    <div
      className="
        flex flex-col items-center justify-center min-h-screen text-center px-6 py-10 relative
        bg-background text-foreground
      "
    >
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-extrabold text-primary mb-2"
      >
        Welcome Back
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="flex items-center mb-8 gap-1 text-muted-foreground"
      >
        Login To Snapcart Today <Leaf className="size-5 text-primary" />
      </motion.p>

      <Form {...form}>
        <motion.form
          onSubmit={form.handleSubmit(HandleSubmit)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-col gap-5 w-full max-w-sm"
        >
          <ControlledInput<ILoginSchema>
            name="email"
            type="email"
            placeholder="example@.com"
            className="w-full"
            icon={<Mail className="size-5 text-muted-foreground" />}
          />

          <ControlledInput<ILoginSchema>
            name="password"
            placeholder="Password"
            type="password"
            className="w-full"
            icon={<Key className="size-5 text-muted-foreground" />}
          />

          <Button
            disabled={!form.formState.isValid}
            className="cursor-pointer h-10 bg-primary text-primary-foreground"
            type="submit"
            loading={form.formState.isSubmitting}
          >
            Login
          </Button>

          <div className="flex items-center gap-2 text-sm mt-2 text-muted-foreground">
            <span className="bg-border h-px flex-1"></span>
            OR
            <span className="bg-border h-px flex-1"></span>
          </div>

          <Button
            variant="default"
            className="h-10 border bg-card hover:bg-muted text-foreground"
            type="button"
            onClick={() => signIn('google', { callbackUrl: '/' })}
          >
            <Image
              src="/google-logo.png"
              className="size-5"
              width={400}
              height={400}
              alt="google-logo"
            />
            <span className="font-medium">Continue with Google</span>
          </Button>
        </motion.form>
      </Form>

      <Link href="/register" className="mt-6 text-sm flex items-center gap-1 text-muted-foreground">
        Already have an account?
        <LogIn className="size-4" />
        <span className="text-primary">Sig Up</span>
      </Link>
    </div>
  )
}

export default Login
