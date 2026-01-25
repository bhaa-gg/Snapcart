'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Roles } from '@/lib/constants'
import { UserCog, User, Bike, ArrowRight } from 'lucide-react'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import {
  EditRoleMobileSchema,
  EditRoleMobileSchemaDefaultValues,
  IEditRoleMobileSchema,
} from '@/lib/schema'
import { zodResolver } from '@hookform/resolvers/zod'
import * as RadioGroup from '@radix-ui/react-radio-group'
import ControlledInput from '../ui/controlled-input'
import { Button } from '../ui/button'
import axios from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { useSession } from 'next-auth/react'

const EditRoleMobile = () => {
  const router = useRouter()
  const { update } = useSession()
  const form = useForm<IEditRoleMobileSchema>({
    resolver: zodResolver(EditRoleMobileSchema),
    defaultValues: EditRoleMobileSchemaDefaultValues,
  })

  const [roles, setRoles] = useState([
    {
      id: Roles.ADMIN,
      label: 'Admin',
      icon: UserCog,
    },
    {
      id: Roles.USER,
      label: 'User',
      icon: User,
    },
    {
      id: Roles.DELIVERYBOY,
      label: 'Delivery Boy',
      icon: Bike,
    },
  ])

  const handleSubmit: SubmitHandler<IEditRoleMobileSchema> = async (data) => {
    try {
      await axios
        .post('/api/user/edit-role-mobile', data)
        .then(async (res) => {
          if (res.status == 200) {
            toast.success(res.data.message, { position: 'top-center' })
            await update({
              role: data.role,
            })
            router.push('/')
          }
        })
        .catch((err) => {
          console.log(err)
          toast.error(err.response.data.message, { position: 'top-center' })
        })
    } catch (error) {
      toast.error('Something went wrong', { position: 'top-center' })
    }
  }

  const checkAdminExist = async () => {
    await axios
      .get('/api/check-for-admin')
      .then((res) => {
        if (res.data.adminExist) {
          setRoles(roles.filter((role) => role.id !== Roles.ADMIN))
        }
      })
      .catch((err) => {
        console.log(err)
      })
  }

  useEffect(() => {
    checkAdminExist()
  }, [])

  return (
    <div className="flex w-full p-6 min-h-screen flex-col  text-foreground">
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl text-center mt-8 md:text-4xl font-extrabold text-primary"
      >
        Select Your Role
      </motion.h1>

      <FormProvider {...form}>
        <motion.form
          onSubmit={form.handleSubmit(handleSubmit)}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="mt-10 space-y-6"
        >
          {/* Roles Radio Group */}
          <Controller
            name="role"
            control={form.control}
            render={({ field }) => (
              <RadioGroup.Root
                value={field.value}
                onValueChange={field.onChange}
                className="flex md:flex-row flex-col gap-6 items-center justify-center"
              >
                {roles.map((item) => {
                  const isSelected = field.value === item.id
                  const Icon = item.icon
                  return (
                    <motion.label
                      key={item.id}
                      whileTap={{ scale: 0.95 }}
                      className={`
                    flex cursor-pointer border-2 rounded-2xl transition-all p-4 flex-col items-center gap-4 size-44
                    ${
                      isSelected
                        ? 'border-primary shadow-lg bg-primary/10 dark:bg-primary/20'
                        : 'border-border bg-background hover:border-primary dark:border-gray-700 dark:bg-background'
                    }
                  `}
                    >
                      <RadioGroup.Item value={item.id} className="hidden" />

                      <Icon
                        className={`size-24 md:size-32 ${
                          isSelected ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      />

                      <span
                        className={`text-lg font-semibold ${
                          isSelected ? 'text-primary' : 'text-muted-foreground'
                        }`}
                      >
                        {item.label}
                      </span>
                    </motion.label>
                  )
                })}
              </RadioGroup.Root>
            )}
          />

          {/* Mobile Input */}
          <div className="flex items-center justify-center">
            <ControlledInput<IEditRoleMobileSchema>
              name="mobile"
              label="Mobile"
              placeholder="ex:01230042562"
              containerClassName="w-1/4"
            />
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-center">
            <Button
              loading={form.formState.isSubmitting}
              disabled={form.formState.isSubmitting || !form.formState.isValid}
              type="submit"
              className="h-10 hover:scale-95 transition-all cursor-pointer"
            >
              Go To Home <ArrowRight className="ml-2" />
            </Button>
          </div>
        </motion.form>
      </FormProvider>
    </div>
  )
}

export default EditRoleMobile
