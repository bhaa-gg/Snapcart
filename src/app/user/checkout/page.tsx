'use client'
import { Button } from '@/components/ui/button'
import { ArrowLeft, CreditCard, CreditCardIcon, MapPin } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import CheckoutForm from './_components/checkout-form'

const Checkout = () => {
  const router = useRouter()
  return (
    <main className="w-[92%] mdm:w-[80%] mx-auto relative">
      <Button
        onClick={() => router.push('/user/cart')}
        variant={'ghost'}
        className="
      absolute top-2 left-0 flex items-center gap-2
      !bg-transparent cursor-pointer
      transition-all hover:scale-105 active:scale-95

      text-yellow-700 hover:text-yellow-800
      dark:text-yellow-400 dark:hover:text-yellow-300
      font-semibold
    "
      >
        <ArrowLeft className="size-4" />
        <span className="hidden sm:inline">Back To Home</span>
      </Button>

      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="
      text-3xl md:text-4xl text-center font-bold mb-10
      text-yellow-700 dark:text-yellow-400
    "
      >
        Checkout
      </motion.h1>

      <CheckoutForm />
    </main>
  )
}

export default Checkout
