'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Key, Leaf, LogIn, Mail, User } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ControlledInput from '@/components/ui/controlled-input'

import { zodResolver } from '@hookform/resolvers/zod'
import { SubmitHandler, useForm } from 'react-hook-form'
import { Form } from '@/components/ui/form'
import { IRegisterSchema, RegisterSchema, RegisterSchemaDefaultValues } from '../register.schema'
import Image from 'next/image'
import axios from 'axios'
import { toast } from 'sonner'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

type RegisterFormProps = {
  setStep: (num: number) => void
}

const RegisterForm = ({ setStep }: RegisterFormProps) => {
  const router = useRouter()
  const form = useForm<IRegisterSchema>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: RegisterSchemaDefaultValues,
  })

  const HandleSubmit: SubmitHandler<IRegisterSchema> = async (data: IRegisterSchema) => {
    await axios
      .post('/api/auth/register', data)
      .then((res) => {
        router.push('/login')
      })
      .catch((err) => {
        toast.error(err.response.data.message, { position: 'top-center' })
      })
  }

  return (
    <motion.div
      initial={{ x: 200, opacity: 0 }}
      whileInView={{ x: 0, opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="
    flex flex-col items-center justify-center min-h-screen text-center px-6 py-10 relative
    bg-background text-foreground
  "
    >
      {/* Back Button */}
      <Button
        onClick={() => setStep(1)}
        className="
      absolute top-6 left-6 flex items-center gap-2 bg-transparent
      text-primary hover:text-primary/80 transition-all cursor-pointer
    "
      >
        <ArrowLeft className="size-5" />
        <span>Back</span>
      </Button>

      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-extrabold text-primary mb-2"
      >
        Create Account
      </motion.h1>

      {/* Subtext */}
      <p className="flex items-center mb-8 gap-1 text-muted-foreground">
        Join Snapcart Today <Leaf className="size-5 text-primary" />
      </p>

      {/* Form */}
      <Form {...form}>
        <motion.form
          onSubmit={form.handleSubmit(HandleSubmit)}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col gap-5 w-full max-w-sm"
        >
          <ControlledInput<IRegisterSchema>
            name="name"
            type="text"
            placeholder="Enter User Name"
            className="w-full"
            icon={<User className="size-5 text-muted-foreground" />}
          />
          <ControlledInput<IRegisterSchema>
            name="email"
            type="email"
            placeholder="example@.com"
            className="w-full"
            icon={<Mail className="size-5 text-muted-foreground" />}
          />
          <ControlledInput<IRegisterSchema>
            name="password"
            placeholder="Password"
            type="password"
            className="w-full"
            icon={<Key className="size-5 text-muted-foreground" />}
          />

          <Button
            disabled={!form.formState.isValid}
            className="cursor-pointer h-10"
            type="submit"
            loading={form.formState.isSubmitting}
          >
            Register
          </Button>

          {/* Divider */}
          <div className="flex items-center gap-2 mt-2 text-sm text-muted-foreground">
            <span className="h-px flex-1 bg-border" />
            OR
            <span className="h-px flex-1 bg-border" />
          </div>

          {/* Google Sign-In */}
          <Button
            variant="default"
            type="button"
            onClick={() => signIn('google', { callbackUrl: '/' })}
            className="
          flex items-center justify-center gap-2 h-10
          bg-muted text-muted-foreground border hover:bg-accent/50
        "
          >
            <Image
              src="/google-logo.png"
              width={20}
              height={20}
              alt="google-logo"
              className="size-5"
            />
            <span className="font-medium">Continue with Google</span>
          </Button>
        </motion.form>
      </Form>

      {/* Login Link */}
      <Link href="/login" className="flex items-center gap-1 mt-6 text-sm text-muted-foreground">
        Already have an account?
        <LogIn className="size-4" />
        <span className="text-primary">Sign In</span>
      </Link>
    </motion.div>
  )
}

export default RegisterForm
