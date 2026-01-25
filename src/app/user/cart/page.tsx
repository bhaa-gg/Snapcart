'use client'
import { ArrowLeft, Minus, Plus, ShoppingBasket, Trash2 } from 'lucide-react'
import Link from 'next/link'
import React, { useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { InitCart, RemoveFromCart, syncCartUpdate, UpdateQuantity } from '@/redux/slices/cart.slice'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'
import { useCart } from '@/services/cart/useCartQueries'

const CartPage = () => {
  const { cartData, subTotal, deliveryFee, finalTotal } = useSelector(
    (state: RootState) => state.cart,
  )
  const { data } = useCart()

  const router = useRouter()
  const dispatch = useDispatch()
  const OnUpdateQuantity = (id: string, num: number) => {
    if (num == 0) {
      dispatch(RemoveFromCart(id))
      toast.success('Item removed from cart', { position: 'top-center' })
    } else {
      dispatch(UpdateQuantity({ id, num }))
    }
    dispatch(syncCartUpdate())
  }

  useEffect(() => {
    if (data ) {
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
    <main
      className="
    w-[95%] sm:w-[90%] mdm:w-[80%] mx-auto mt-8 relative
    text-gray-900 dark:text-gray-100
  "
    >
      <Link
        href="/"
        className="
      absolute cursor-pointer -top-2 left-0 flex items-center gap-2
      text-yellow-700 dark:text-yellow-400
      hover:text-yellow-800 dark:hover:text-yellow-300
      font-medium transition-all
    "
      >
        <ArrowLeft className="size-5" />
        <span className="hidden sm:inline">Back To Home</span>
      </Link>

      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="
      text-2xl sm:text-3xl md:text-4xl text-center font-bold
      text-yellow-700 dark:text-yellow-400 mb-10
    "
      >
        🛒 Your Shopping Cart
      </motion.h2>

      {cartData.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="
        text-center py-20 rounded-2xl space-y-4
        bg-white dark:bg-gray-900
        shadow-md dark:shadow-none
      "
        >
          <ShoppingBasket className="size-16 text-gray-700 dark:text-gray-300 mx-auto" />
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Your cart is empty, Please add some products
          </p>
          <Link
            href="/"
            className="
          text-white cursor-pointer bg-yellow-600
          px-6 py-3 rounded-full hover:bg-yellow-700
          transition-all inline-block font-medium
        "
          >
            Continue Shopping
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* LEFT SIDE */}
          <div className="lg:col-span-2 space-y-5">
            <AnimatePresence>
              <div className="space-y-8">
                {cartData.map((cartItem) => (
                  <motion.div
                    key={cartItem._id.toString()}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="
                  flex flex-col sm:flex-row items-center
                  bg-white dark:bg-gray-900
                  rounded-2xl p-5
                  shadow-md dark:shadow-none
                  border border-gray-100 dark:border-gray-800
                  hover:shadow-xl transition-all duration-300
                "
                  >
                    <div
                      className="
                    relative w-28 h-28 sm:w-24 sm:h-24 md:w-28 md:h-28
                    flex-shrink-0 rounded-xl overflow-hidden
                    bg-gray-50 dark:bg-gray-800
                  "
                    >
                      <Image
                        src={cartItem.image ?? 'https://placehold.co/600x400?text=No+Image'}
                        alt={cartItem.name}
                        fill
                        className="object-contain p-3 transition-transform duration-300 hover:scale-105"
                      />
                    </div>

                    <div className="mt-4 sm:mt-0 sm:ml-4 flex-1 text-center sm:text-left">
                      <h3 className="text-base sm:text-lg font-semibold text-gray-800 dark:text-gray-100 line-clamp-1">
                        {cartItem.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        {cartItem.category}
                      </p>
                      <p className="text-sm sm:text-base font-bold text-yellow-700 dark:text-yellow-400 mt-1">
                        ${Number(cartItem.price) * cartItem.quantity}
                      </p>
                    </div>

                    <div
                      className="
                    flex items-center justify-center sm:justify-end gap-3
                    mt-3 sm:mt-0
                    bg-gray-50 dark:bg-gray-800
                    px-3 py-2 rounded-full
                  "
                    >
                      <Button
                        onClick={() =>
                          OnUpdateQuantity(cartItem._id.toString(), cartItem.quantity - 1)
                        }
                        className="
                      bg-transparent hover:bg-yellow-300 dark:hover:bg-yellow-500/20
                      rounded-full p-1.5 border border-primary/30
                    "
                      >
                        <Minus className="size-3.5 text-yellow-700 dark:text-yellow-400" />
                      </Button>

                      <span className="text-sm font-semibold w-6 text-center text-gray-800 dark:text-gray-100">
                        {cartItem.quantity}
                      </span>

                      <Button
                        onClick={() =>
                          OnUpdateQuantity(cartItem._id.toString(), cartItem.quantity + 1)
                        }
                        className="
                      bg-transparent hover:bg-yellow-300 dark:hover:bg-yellow-500/20
                      rounded-full p-1.5 border border-primary/30
                    "
                      >
                        <Plus className="size-3.5 text-yellow-700 dark:text-yellow-400" />
                      </Button>
                    </div>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => OnUpdateQuantity(cartItem._id.toString(), 0)}
                      className="
                    text-red-600 hover:text-red-700
                    dark:text-red-400 dark:hover:text-red-300
                    sm:ml-4 mt-3 sm:mt-0
                  "
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </motion.div>
                ))}
              </div>
            </AnimatePresence>
          </div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="
          bg-white dark:bg-gray-900
          space-y-4 rounded-2xl p-6
          shadow-xl dark:shadow-none
          border border-gray-100 dark:border-gray-800
          h-fit sticky top-24
        "
          >
            <h2 className="text-lg sm:text-xl font-bold text-gray-800 dark:text-gray-100">
              Order Summary
            </h2>

            <div className="space-y-3 text-gray-700 dark:text-gray-300">
              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span className="text-yellow-700 dark:text-yellow-400 font-semibold">
                  $ {subTotal}
                </span>
              </div>

              <div className="flex justify-between text-lg">
                <span>Delivery Fee</span>
                <span className="text-yellow-700 dark:text-yellow-400 font-semibold">
                  $ {deliveryFee}
                </span>
              </div>

              <hr className="border-gray-200 dark:border-gray-700" />

              <div className="flex justify-between text-lg font-bold">
                <span>Final Total</span>
                <span className="text-yellow-700 dark:text-yellow-400">$ {finalTotal}</span>
              </div>
            </div>

            <Button
              onClick={() => router.push('/user/checkout')}
              className="
            h-10 text-white rounded-full
            hover:scale-105 active:scale-95 transition-all
          "
            >
              Process To Checkout
            </Button>
          </motion.div>
        </div>
      )}
    </main>
  )
}

export default CartPage
