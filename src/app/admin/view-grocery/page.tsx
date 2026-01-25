/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useGroceries } from '@/services/grocery/use-grocery-queris'
import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Package, Pencil, Search } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { IGrocery } from '@/models/grocery.model'
import Image from 'next/image'
import UpdateGroceryModel from '@/components/ui/update-grocery-model'
import { IGrocerySchemaUi } from '@/lib/schemas/grocery.schema'
import axios from 'axios'
import { toast } from 'sonner'
import { useQueryClient } from '@tanstack/react-query'
import DeliveryLoadingAnimation from '@/components/global/loadin'

const ViewGrocery = () => {
  const router = useRouter()
  const { data, isLoading } = useGroceries()
  const queryClient = useQueryClient()

  const [open, setOpen] = useState<boolean>(false)
  const [Grocery, setGrocery] = useState<IGrocery | null>(null)
  const [filter, setFilter] = useState<IGrocery[]>([])
  const [search, setSearch] = useState<string>('')

  const onSubmitAction = async (data: IGrocerySchemaUi) => {
    const fromData = new FormData()

    fromData.set('groceryId', Grocery?._id.toString() ?? '')
    fromData.set('name', data.name)
    fromData.set('category', data.category)
    fromData.set('price', data.price)
    fromData.set('unit', data.unit)
    if (data.image && data.image.length > 0) {
      fromData.set('image', data.image[0])
    }

    await axios
      .post('/api/admin/edit-grocery', fromData)
      .then((res) => {
        console.log({ res })
        toast.success(res.data.message, { position: 'top-center' })
        setGrocery(null)
        queryClient.invalidateQueries({ queryKey: ['groceries'] })
      })
      .catch((err) => {
        console.log({ err })
        toast.error(JSON.stringify(err.response.data.errors), { position: 'top-center' })
      })
  }

  const onDeleteAction = async () => {
    await axios
      .post('/api/admin/delete-grocery', { groceryId: Grocery?._id })
      .then((res) => {
        console.log({ res })
        toast.success(res.data.message, { position: 'top-center' })
        setGrocery(null)
        queryClient.invalidateQueries({ queryKey: ['groceries'] })
      })
      .catch((err) => {
        console.log({ err })
        toast.error(JSON.stringify(err.response.data.message), { position: 'top-center' })
      })
    queryClient.invalidateQueries({ queryKey: ['groceries'] })
  }

  const filteredGroceries = React.useMemo(() => {
    if (!data) return []
    if (!search) return data
    return data.filter((grocery) => grocery.name.toLowerCase().includes(search.toLowerCase()))
  }, [data, search])

  if (isLoading) {
    return (
      <div className="max-w-4xl mt-10 mx-auto">
        <DeliveryLoadingAnimation />
      </div>
    )
  }
  if (!data?.length) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-2xl md:text-3xl font-extrabold text-yellow-700 dark:text-yellow-400 flex items-center justify-center gap-2">
          <Package className="size-8 text-yellow-600 dark:text-yellow-400" />
          No Groceries Found
        </h1>
        <Button
          onClick={() => router.push('/')}
          className="cursor-pointer mt-6 rounded-full dark:bg-zinc-900 dark:text-gray-100"
        >
          <ArrowLeft className="size-4" />
          Back
        </Button>
      </div>
    )
  }
  return (
    <>
      <div className="pt-4 w-[95%] space-y-8 md:w-[85%] mx-auto pb-20">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-8 text-center sm:text-left"
        >
          <Button
            onClick={() => router.push('/')}
            className="cursor-pointer rounded-full dark:bg-zinc-900 dark:text-gray-100"
          >
            <ArrowLeft className="size-4" />
            <span className="md:block hidden">Back</span>
          </Button>

          <h1 className="text-2xl md:text-3xl font-extrabold text-yellow-700 dark:text-yellow-400 flex items-center justify-center gap-2">
            <Package className="size-8 text-yellow-600 dark:text-yellow-400" />
            Manage Groceries
          </h1>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="
        flex bg-white dark:bg-zinc-900
        rounded-full
        border border-gray-200 dark:border-zinc-700
        px-5 py-2
        shadow-sm hover:shadow-lg
        mx-auto transition-all
        max-w-lg items-center justify-center
      "
        >
          <Search className="size-5 mr-2 text-gray-500 dark:text-gray-400" />
          <Input
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="
          w-full text-2xl
          placeholder:text-gray-400 dark:placeholder:text-gray-500
          !outline-none !ring-0 !border-none shadow-none
          text-gray-800 dark:text-gray-100
          bg-transparent
        "
          />
        </motion.form>

        {isLoading ? (
          <GrocerySkeleton />
        ) : (
          <div className="space-y-6">
            {filteredGroceries?.map((grocery: IGrocery) => (
              <div
                key={grocery._id.toString()}
                className="
            hover:scale-105 transition-all
            bg-white dark:bg-zinc-900
            rounded-2xl shadow-md hover:shadow-xl
            border border-gray-100 dark:border-zinc-800
            flex flex-col sm:flex-row
            items-center sm:items-start gap-5 p-5
          "
              >
                <div className="relative w-full sm:w-44 aspect-square rounded-xl overflow-hidden border border-gray-200 dark:border-zinc-700">
                  <Image
                    src={grocery?.image ?? ''}
                    className="object-cover hover:scale-110 transition-transform duration-500"
                    alt={grocery?.name}
                    fill
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between w-full">
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-lg truncate">
                      {grocery?.name}
                    </h3>
                    <p className="text-gray-500 dark:text-gray-400 text-sm capitalize">
                      {grocery?.category}
                    </p>
                  </div>

                  <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <p className="text-lg text-yellow-700 dark:text-yellow-400 font-bold">
                      ${grocery?.price}/
                      <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">
                        {grocery?.unit}
                      </span>
                    </p>

                    <Button
                      onClick={() => {
                        setOpen(true)
                        setGrocery(grocery)
                      }}
                      className="
                  hover:scale-105 active:scale-95 transition-all
                  cursor-pointer text-white
                  bg-yellow-600 hover:bg-yellow-700
                  dark:bg-yellow-500 dark:hover:bg-yellow-600
                "
                    >
                      <Pencil className="size-4" />
                      Edit
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {open && Grocery && (
        <UpdateGroceryModel
          open={open}
          setGrocery={setGrocery}
          setOpen={setOpen}
          grocery={Grocery}
          onSubmitAction={onSubmitAction}
          onDeleteAction={onDeleteAction}
        />
      )}
    </>
  )
}

export default ViewGrocery

function GrocerySkeleton() {
  return (
    <div className="space-y-6">
      {Array.from({ length: 5 }).map((_, i) => (
        <div
          key={i}
          className="
            animate-pulse
            bg-white dark:bg-zinc-900
            rounded-2xl shadow-md
            border border-gray-100 dark:border-zinc-800
            flex flex-col sm:flex-row
            items-center sm:items-start gap-5 p-5
          "
        >
          {/* Image skeleton */}
          <div className="w-full sm:w-44 aspect-square rounded-xl overflow-hidden bg-gray-200 dark:bg-zinc-700" />

          {/* Content */}
          <div className="flex flex-1 flex-col justify-between w-full">
            <div className="space-y-2">
              {/* Name */}
              <div className="h-5 w-1/2 rounded bg-gray-200 dark:bg-zinc-700" />
              {/* Category */}
              <div className="h-4 w-1/3 rounded bg-gray-200 dark:bg-zinc-700" />
            </div>

            <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              {/* Price */}
              <div className="h-6 w-32 rounded bg-gray-200 dark:bg-zinc-700" />

              {/* Button */}
              <div className="h-10 w-24 rounded-lg bg-gray-200 dark:bg-zinc-700" />
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
