/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { ArrowLeft, PlusCircle } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import { motion } from 'framer-motion'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import {
  GrocerySchemaUi,
  GrocerySchemaUiDefaultValue,
  IGrocerySchemaUi,
} from '@/lib/schemas/grocery.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import ControlledInput from '@/components/ui/controlled-input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Categories, Units } from '@/lib/constants'
import { Label } from '@radix-ui/react-label'
import ImageUploader from '@/components/ui/image-uploader'
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import axios from 'axios'
import { useQueryClient } from '@tanstack/react-query'

const AddGrocery = () => {
  const form = useForm<IGrocerySchemaUi>({
    mode: 'all',
    defaultValues: GrocerySchemaUiDefaultValue,
    resolver: zodResolver(GrocerySchemaUi as any),
  })
  const queryClient = useQueryClient()

  const onSubmit: SubmitHandler<IGrocerySchemaUi> = async (data: IGrocerySchemaUi) => {
    const fromData = new FormData()
    fromData.set('name', data.name)
    fromData.set('category', data.category)
    fromData.set('price', data.price)
    fromData.set('unit', data.unit)
    if (data.image && data.image.length > 0) {
      fromData.set('image', data.image[0])
    }
    await axios
      .post('/api/admin/add-grocery', fromData)
      .then((res) => {
        console.log({ res })
        toast.success(res.data.message, { position: 'top-center' })
        form.reset({
          name: '',
          category: null as any,
          price: '',
          unit: null as any,
          image: [],
        })
        queryClient.invalidateQueries({ queryKey: ['groceries'] })
      })
      .catch((err) => {
        console.log({ err })
        toast.error(JSON.stringify(err.response.data.errors ?? 'Error In Add Item'), {
          position: 'top-center',
        })
      })
  }
  return (
    <div
      className="
    min-h-screen flex items-center justify-center py-16 px-4 relative
    bg-transparent
  "
    >
      <Link
        href="/"
        className="
      absolute top-6 left-6 flex items-center gap-2 font-semibold
      bg-white px-4 py-2 rounded-full text-primary
      hover:bg-yellow-100 hover:shadow-lg transition-all

      dark:bg-zinc-800
      dark:text-zinc-100
      dark:hover:bg-zinc-700
    "
      >
        <ArrowLeft className="size-5" />
        <span className="hidden md:flex">Back to Home</span>
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="
      bg-white max-w-2xl w-full rounded-3xl p-8
      shadow-2xl border border-primary/30

      dark:bg-zinc-900
      dark:border-zinc-700
      dark:shadow-black/60
    "
      >
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-3">
            <PlusCircle className="size-8 text-primary" />
            <h1 className="dark:text-zinc-100">Add Your Grocery</h1>
          </div>
          <p className="text-gray-500 text-sm mt-2 text-center dark:text-zinc-400">
            Fill out the form below to add your grocery
          </p>
        </div>

        <FormProvider {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-6 w-full">
            <ControlledInput<IGrocerySchemaUi>
              name="name"
              label="Grocery Name *"
              placeholder="eg:Milk,sweets"
            />

            <div className="grid gap-4 md:grid-cols-2">
              <Controller
                control={form.control}
                name="category"
                render={({ field, fieldState }) => (
                  <div>
                    <Label className="text-sm mb-2 dark:text-zinc-200">
                      Category <span className="text-red-500">*</span>
                    </Label>

                    <Select value={field.value ?? ''} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full !h-10 dark:bg-zinc-800 dark:text-zinc-100">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-zinc-900">
                        {Object.entries(Categories).map(([key, value], index) => (
                          <SelectItem key={`${key}-${index}`} value={value}>
                            {value}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {fieldState.error && (
                      <p className="text-sm text-red-500">{fieldState.error?.message}</p>
                    )}
                  </div>
                )}
              />

              <Controller
                control={form.control}
                name="unit"
                render={({ field, fieldState }) => (
                  <div>
                    <Label className="text-sm mb-2 dark:text-zinc-200">
                      Unit <span className="text-red-500">*</span>
                    </Label>

                    <Select value={field.value ?? ''} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full !h-10 dark:bg-zinc-800 dark:text-zinc-100">
                        <SelectValue placeholder="Select Units" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-zinc-900">
                        {Object.entries(Units).map(([key, value], index) => (
                          <SelectItem key={`${key}-${index}`} value={value}>
                            {value}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {fieldState.error && (
                      <p className="text-sm text-red-500">{fieldState.error?.message}</p>
                    )}
                  </div>
                )}
              />
            </div>

            <ControlledInput<IGrocerySchemaUi>
              name="price"
              type="number"
              label="Price *"
              placeholder="eg: 2.5"
            />

            <Controller
              control={form.control}
              name="image"
              render={({ field, fieldState }) => (
                <>
                  <ImageUploader onChange={field.onChange} files={field.value} />
                  {fieldState.error && (
                    <p className="text-sm text-red-500">{fieldState.error?.message}</p>
                  )}
                </>
              )}
            />

            <div className="flex items-center justify-end">
              <Button
                loading={form.formState.isSubmitting}
                disabled={form.formState.isSubmitting || !form.formState.isValid}
                className="
              w-full md:w-auto
              hover:scale-105 active:scale-95 transition-all cursor-pointer
            "
                type="submit"
              >
                Add Grocery
              </Button>
            </div>
          </form>
        </FormProvider>
      </motion.div>
    </div>
  )
}

export default AddGrocery
