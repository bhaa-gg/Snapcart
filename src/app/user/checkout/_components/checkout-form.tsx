/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { Button } from '@/components/ui/button'
import {
  Building,
  CreditCard,
  CreditCardIcon,
  Home,
  LocateFixed,
  MapPin,
  Navigation,
  Phone,
  Search,
  Truck,
  User,
} from 'lucide-react'
import React, { useEffect, useState, useTransition } from 'react'
import ControlledInput from '@/components/ui/controlled-input'
import { FormProvider, SubmitHandler, useForm } from 'react-hook-form'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import {
  IUserCheckSchema,
  UserCheckSchema,
  UserCheckSchemaDefaultValues,
} from '@/lib/schemas/user.schema'
import { zodResolver } from '@hookform/resolvers/zod'

import dynamic from 'next/dynamic'
const MapView = dynamic(() => import('@/components/ui/map-view'), { ssr: false })

import { motion } from 'framer-motion'
import { PaymentMethods } from '@/lib/constants'
import axios from 'axios'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { useQueryClient } from '@tanstack/react-query'
import { InitCart, ResetCart, syncCartUpdate } from '@/redux/slices/cart.slice'
import { useCart } from '@/services/cart/useCartQueries'

const CheckoutForm = () => {
  const [isPending, startTransition] = useTransition()
  const [SearchQuery, setSearchQuery] = useState<string>('')
  const queryClient = useQueryClient()

  const dispatch = useDispatch()
  const [isPendingLocation, startTransitionLocation] = useTransition()

  const { userData } = useSelector((state: RootState) => state.user)
  const { cartData, subTotal, finalTotal, deliveryFee } = useSelector(
    (state: RootState) => state.cart,
  )

  const { data } = useCart()

  const router = useRouter()

  const form = useForm({
    resolver: zodResolver(UserCheckSchema),
    mode: 'all',
    defaultValues: UserCheckSchemaDefaultValues({
      fullName: (userData?.name as string) || '',
      mobile: (userData?.mobile as string) || '',
    }),
  })

  const setPosition = (lat: number, lng: number) => {
    form.setValue('lat', lat)
    form.setValue('lng', lng)
  }
  const setPositionData = (values: any) => {
    form.setValue('city', values.address.country)
    form.setValue('state', values.address.state)
    form.setValue('pinCode', values.address.postcode)
    form.setValue('fullAddress', values.display_name)
  }
  const handleSearch = () => {
    if (SearchQuery.trim() === '') return
    startTransition(async () => {
      const { OpenStreetMapProvider } = await import('leaflet-geosearch')
      const provider = new OpenStreetMapProvider()
      const results = await provider.search({ query: SearchQuery })
      if (results.length === 0) return
      const { x, y } = results[0]
      setPosition(y, x)
    })
  }
  const getMyLocation = () => {
    startTransitionLocation(() => {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          (position) => {
            const { latitude, longitude } = position.coords
            form.setValue('lat', latitude ?? 0)
            form.setValue('lng', longitude ?? 0)
          },
          (err) => {
            toast.error('Error getting location : ' + err.message + ' please enable location', {
              position: 'top-center',
            })
          },
          {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0,
          },
        )
      }
    })
  }

  const onSubmitCod = async (data: IUserCheckSchema) => {
    if (!cartData.length) {
      toast.error('Your cart is empty!', { position: 'top-center' })
      return
    }
    await axios
      .post('/api/user/order', {
        userId: userData?._id,
        items: cartData.map((item) => ({
          grocery: item._id,
          quantity: item.quantity,
          name: item.name,
          unit: item.unit,
          image: item.image,
          price: item.price,
        })),
        totalAmount: finalTotal,
        paymentMethod: data.paymentMethod,
        address: {
          fullName: data.fullName,
          mobile: data.mobile,
          city: data.city,
          state: data.state,
          pinCode: data.pinCode,
          fullAddress: data.fullAddress,
          lat: data.lat,
          lng: data.lng,
        },
      })
      .then((res) => {
        console.log('Order Placed:', res.data)
        onSuccessCheckout()
        router.push('/user/order-success')
      })
      .catch((err) => {
        console.log('Error in placing order:', err)
        toast.error(JSON.stringify(err.response.data.errors), { position: 'top-center' })
      })
  }
  const onSubmitOnline = async (data: IUserCheckSchema) => {
    if (!cartData.length) {
      toast.error('Your cart is empty!', { position: 'top-center' })
      return
    }
    await axios
      .post('/api/user/payment', {
        userId: userData?._id,
        items: cartData.map((item) => ({
          grocery: item._id,
          quantity: item.quantity,
          name: item.name,
          unit: item.unit,
          image: item.image,
          price: item.price,
        })),
        totalAmount: finalTotal,
        paymentMethod: data.paymentMethod,
        address: {
          fullName: data.fullName,
          mobile: data.mobile,
          city: data.city,
          state: data.state,
          pinCode: data.pinCode,
          fullAddress: data.fullAddress,
          lat: data.lat,
          lng: data.lng,
        },
      })
      .then((res) => {
        console.log('Order Placed:', res.data)
        onSuccessCheckout()
        if (window.location.href) {
          window.location.href = res.data.url
        }
      })
      .catch((err) => {
        console.log('Error in placing order:', err)
        // toast.error(JSON.stringify(err.response.data.errors), { position: 'top-center' })
      })
  }
  const onSubmit: SubmitHandler<IUserCheckSchema> = (data: IUserCheckSchema) => {
    console.log('Form Data:', data)
    if (data.paymentMethod === PaymentMethods.COD) {
      onSubmitCod(data)
    } else {
      onSubmitOnline(data)
    }
    queryClient.invalidateQueries({ queryKey: ['orders'] })
  }
  const onSuccessCheckout = () => {
    dispatch(ResetCart())

    dispatch(syncCartUpdate())
  }

  // console.log({
  //   err: form.formState.errors,
  // })

  useEffect(() => {
    if (!userData) return
    form.setValue('fullName', userData.name as string)
    form.setValue('mobile', userData.mobile as string)
  }, [userData])
  useEffect(() => {
    getMyLocation()
  }, [])

  useEffect(() => {
    if (data) {
      dispatch(
        InitCart({
          cartData: data?.cartData,
          subTotal: data?.subTotal,
          finalTotal: data?.finalTotal,
          deliveryFee: data?.deliveryFee,
        }),
      )
    }
  }, [data])

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="grid md:grid-cols-2 gap-8">
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="
      bg-white dark:bg-zinc-900
      rounded-2xl
      shadow-lg hover:shadow-xl dark:shadow-black/50
      transition-all duration-300
      p-6 border
      border-gray-100 dark:border-zinc-800
    "
      >
        <h2 className="text-xl font-semibold mb-8 flex items-center gap-2 text-gray-800 dark:text-gray-100">
          <MapPin className="text-yellow-700 dark:text-yellow-400" /> Delivery Address
        </h2>

        <FormProvider {...form}>
          <div className="space-y-4">
            <ControlledInput<IUserCheckSchema>
              icon={<User className="text-yellow-600 dark:text-yellow-400 size-5" />}
              type="text"
              name="fullName"
            />
            <ControlledInput<IUserCheckSchema>
              icon={<Phone className="text-yellow-600 dark:text-yellow-400 size-5" />}
              type="text"
              name="mobile"
            />
            <ControlledInput<IUserCheckSchema>
              icon={<Home className="text-yellow-600 dark:text-yellow-400 size-5" />}
              type="text"
              name="fullAddress"
              placeholder="Full Address..."
            />

            <div className="grid grid-cols-3 gap-3">
              <ControlledInput<IUserCheckSchema>
                icon={<Building className="text-yellow-600 dark:text-yellow-400 size-5" />}
                type="text"
                name="city"
                placeholder="City..."
              />
              <ControlledInput<IUserCheckSchema>
                icon={<Navigation className="text-yellow-600 dark:text-yellow-400 size-5" />}
                type="text"
                name="state"
                placeholder="State..."
              />
              <ControlledInput<IUserCheckSchema>
                icon={<Search className="text-yellow-600 dark:text-yellow-400 size-5" />}
                type="number"
                name="pinCode"
                placeholder="Pincode..."
              />
            </div>

            <div className="flex gap-2 items-center">
              <ControlledInput
                type="text"
                value={SearchQuery}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  setSearchQuery(e.target.value)
                }}
                name="Search"
                placeholder="Search City or Area..."
              />
              <Button
                onClick={handleSearch}
                disabled={isPending}
                loading={isPending}
                type="button"
                variant={'default'}
                className="
              h-10 text-white
              bg-yellow-600 hover:bg-yellow-700
              dark:bg-yellow-500 dark:hover:bg-yellow-600
            "
              >
                Search
              </Button>
            </div>

            <div className="sa">{isPendingLocation && 'Loading...'}</div>
            <div
              className="relative mt-6 h-80 border rounded-xl overflow-hidden shadow-inner
          border-gray-200 dark:border-zinc-700
        "
            >
              {form.watch('lat') && form.watch('lng') && (
                <MapView
                  setPositionData={setPositionData}
                  setPosition={setPosition}
                  lat={form.watch('lat') ?? 0}
                  lng={form.watch('lng') ?? 0}
                />
              )}

              <Button
                onClick={getMyLocation}
                type="button"
                className="
              absolute bottom-4 right-4 size-10 rounded-full z-50
              cursor-pointer active:scale-95 transition-all
              shadow-lg
              bg-yellow-600 hover:bg-yellow-700
              dark:bg-yellow-500 dark:hover:bg-yellow-600
            "
              >
                <LocateFixed className="text-white size-6" />
              </Button>
            </div>
          </div>
        </FormProvider>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
        className="
      bg-white dark:bg-zinc-900
      rounded-2xl
      shadow-lg hover:shadow-xl dark:shadow-black/50
      transition-all duration-300
      p-6 border h-fit
      border-gray-100 dark:border-zinc-800
    "
      >
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-gray-800 dark:text-gray-100">
          <CreditCard className="text-yellow-700 dark:text-yellow-400" /> Payment Method
        </h2>

        <div className="space-y-4 mb-6">
          <Button
            onClick={() => form.setValue('paymentMethod', PaymentMethods.ONLINE)}
            variant={'secondary'}
            type="button"
            className={`cursor-pointer flex items-center justify-start transition-all border w-full text-start
          ${
            form.watch('paymentMethod') === PaymentMethods.ONLINE
              ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/30'
              : 'hover:bg-yellow-50 dark:hover:bg-yellow-900/20 hover:border-yellow-500'
          }
        `}
          >
            <CreditCardIcon className="text-yellow-700 dark:text-yellow-400" />
            <span className="font-medium text-gray-700 dark:text-gray-200">Pay Online</span>
          </Button>

          <Button
            onClick={() => form.setValue('paymentMethod', PaymentMethods.COD)}
            variant={'secondary'}
            type="button"
            className={`cursor-pointer flex items-center justify-start transition-all border w-full text-start
          ${
            form.watch('paymentMethod') === PaymentMethods.COD
              ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/30'
              : 'hover:bg-yellow-50 dark:hover:bg-yellow-900/20 hover:border-yellow-500'
          }
        `}
          >
            <Truck className="text-yellow-700 dark:text-yellow-400" />
            <span className="font-medium text-gray-700 dark:text-gray-200">Cash On Delivery</span>
          </Button>
        </div>

        <div
          className="border-t pt-4 space-y-2 text-sm sm:text-base
      text-gray-700 dark:text-gray-300
      border-gray-200 dark:border-zinc-700
    "
        >
          <div className="flex justify-between">
            <span className="font-semibold">Subtotal:</span>
            <span className="font-semibold text-yellow-600 dark:text-yellow-400">$ {subTotal}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Delivery Fee:</span>
            <span className="font-semibold text-yellow-600 dark:text-yellow-400">
              $ {deliveryFee}
            </span>
          </div>
          <div
            className="flex justify-between pt-3 border-t text-lg
        border-gray-200 dark:border-zinc-700
      "
          >
            <span className="font-bold">Total:</span>
            <span className="font-semibold text-yellow-600 dark:text-yellow-400">
              $ {finalTotal}
            </span>
          </div>
        </div>

        <Button
          loading={form.formState.isSubmitting}
          disabled={form.formState.isSubmitting}
          type="submit"
          size={'lg'}
          className="
        w-full h-10 mt-6 rounded-full text-white
        transition-all hover:scale-105 active:scale-95 cursor-pointer
        bg-yellow-600 hover:bg-yellow-700
        dark:bg-yellow-500 dark:hover:bg-yellow-600
      "
        >
          {form.watch('paymentMethod') === PaymentMethods.ONLINE ? 'Pay Online' : 'Place Order'}
        </Button>
      </motion.div>
    </form>
  )
}

export default CheckoutForm
