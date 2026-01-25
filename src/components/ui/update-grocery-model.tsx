/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import React, { useEffect, useTransition } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { IGrocery } from '@/models/grocery.model'
import { Controller, FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { GrocerySchemaUi, IGrocerySchemaUi } from '@/lib/schemas/grocery.schema'
import { zodResolver } from '@hookform/resolvers/zod'
import ControlledInput from './controlled-input'
import { Label } from './label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Categories, Units } from '@/lib/constants'
import ImageUploader from './image-uploader'
import { Button } from './button'
type UpdateGroceryModelProps = {
  open: boolean
  setOpen: React.Dispatch<React.SetStateAction<boolean>>
  grocery?: IGrocery | null
  setGrocery: React.Dispatch<React.SetStateAction<IGrocery | null>>
  onSubmitAction: (data: IGrocerySchemaUi) => void
  onDeleteAction: () => void
}

const UpdateGroceryModel = ({
  open,
  setOpen,
  grocery,
  setGrocery,
  onSubmitAction,
  onDeleteAction,
}: UpdateGroceryModelProps) => {
  const form = useForm<IGrocerySchemaUi>({
    mode: 'all',
    resolver: zodResolver(GrocerySchemaUi as any),
  })

  const [pending, startTransition] = useTransition()
  const onSubmit: SubmitHandler<IGrocerySchemaUi> = async (data: IGrocerySchemaUi) => {
    await onSubmitAction(data)
  }
  const onDelete = () => {
    startTransition(async () => {
      await onDeleteAction()
    })
  }

  useEffect(() => {
    if (grocery) {
      form.reset({
        name: grocery.name ?? '',
        category: grocery.category,
        price: grocery.price,
        unit: grocery.unit,
        image: [grocery?.image] as any,
      })
    }
  }, [grocery])

  useEffect(() => {
    if (!open) {
      setGrocery(null)
      setOpen(false)
    }
  }, [open])

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        className="
      sm:max-w-2xl  max-h-[85vh]  overflow-y-scroll
      bg-white dark:bg-zinc-900
      border border-gray-200 dark:border-zinc-800
      text-gray-800 dark:text-gray-100
    "
      >
        <DialogHeader>
          <DialogTitle className="text-gray-800 dark:text-gray-100" />
        </DialogHeader>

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
                    <Label className="text-sm mb-2 text-gray-700 dark:text-zinc-200">
                      Category <span className="text-red-500">*</span>
                    </Label>

                    <Select value={field.value ?? ''} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full !h-10 bg-white dark:bg-zinc-800 text-gray-800 dark:text-zinc-100 border border-gray-200 dark:border-zinc-700">
                        <SelectValue placeholder="Select Category" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-zinc-900">
                        {Object.entries(Categories).map(([key, value], index) => (
                          <SelectItem
                            key={`${key}-${index}`}
                            value={value}
                            className="text-gray-800 dark:text-gray-100"
                          >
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
                    <Label className="text-sm mb-2 text-gray-700 dark:text-zinc-200">
                      Unit <span className="text-red-500">*</span>
                    </Label>

                    <Select value={field.value ?? ''} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full !h-10 bg-white dark:bg-zinc-800 text-gray-800 dark:text-zinc-100 border border-gray-200 dark:border-zinc-700">
                        <SelectValue placeholder="Select Units" />
                      </SelectTrigger>
                      <SelectContent className="bg-white dark:bg-zinc-900">
                        {Object.entries(Units).map(([key, value], index) => (
                          <SelectItem
                            key={`${key}-${index}`}
                            value={value}
                            className="text-gray-800 dark:text-gray-100"
                          >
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
                <div>
                  <ImageUploader onChange={field.onChange} files={field.value} />
                  {fieldState.error && (
                    <p className="text-sm text-red-500">{fieldState.error?.message}</p>
                  )}
                </div>
              )}
            />

            <div className="flex items-center gap-3 justify-end">
              <Button
                loading={form.formState.isSubmitting}
                disabled={form.formState.isSubmitting || !form.formState.isValid}
                className="
              w-full md:w-auto
              hover:scale-105 active:scale-95 transition-all cursor-pointer
              bg-yellow-600 hover:bg-yellow-700
              dark:bg-yellow-500 dark:hover:bg-yellow-600
              text-white
            "
                type="submit"
              >
                Edit Grocery
              </Button>

              <Button
                onClick={onDelete}
                variant="destructive"
                loading={pending}
                disabled={pending || form.formState.isSubmitting || !form.formState.isValid}
                className="
              w-full md:w-auto
              hover:scale-105 active:scale-95 transition-all cursor-pointer
            "
                type="button"
              >
                Delete Grocery
              </Button>
            </div>
          </form>
        </FormProvider>
      </DialogContent>
    </Dialog>
  )
}

export default UpdateGroceryModel
