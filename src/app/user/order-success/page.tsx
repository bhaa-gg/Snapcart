'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle, Package } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const OrderSuccess = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[80vh] px-6 text-center">
      <motion.div
        initial={{ rotate: 180, scale: 0 }}
        animate={{ rotate: 0, scale: 1 }}
        transition={{
          damping: 10,
          stiffness: 100,
          type: 'spring',
        }}
        className="relative"
      >
        <CheckCircle className="size-24 md:size-28 text-yellow-600 dark:text-yellow-400" />
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0.3, 0.3, 0], scale: [1, 0.6, 1] }}
          transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
          className="absolute inset-0"
        >
          <div className="w-full blur-2xl rounded-full h-full bg-yellow-700 dark:bg-yellow-500" />
        </motion.div>
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="text-3xl md:text-4xl font-bold text-yellow-700 dark:text-yellow-400 mt-6"
      >
        Order Placed Successfully
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="mt-4 text-gray-800 dark:text-gray-400 leading-relaxed max-w-md"
      >
        Thank you for shopping with us! Your order has been placed and is being processed. You can
        track its progress in your{' '}
        <span className="font-semibold text-yellow-700 dark:text-yellow-400">My Orders </span>
        section.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: [0, -10, 0] }}
        transition={{ duration: 2, delay: 1, ease: 'easeInOut', repeat: Infinity }}
        className="mt-10"
      >
        <Package className="size-16 md:size-20 text-yellow-500 dark:text-yellow-400" />
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, delay: 1.2 }}
        className="mt-12"
      >
        <Link href="/user/my-orders">
          <Button className="cursor-pointer h-10 rounded-2xl hover:scale-105 active:scale-95 transition-all text-white bg-yellow-600 hover:bg-yellow-700 dark:bg-yellow-500 dark:hover:bg-yellow-600">
            Go To My Orders
            <ArrowRight className="" />
          </Button>
        </Link>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 3, ease: 'easeInOut', repeat: Infinity }}
        className="absolute w-full h-full top-0 left-0 pointer-events-none"
      >
        <div className="absolute top-20 z-0 left-[10%] size-2 bg-yellow-400 dark:bg-yellow-500 animate-bounce rounded-full" />
        <div className="absolute top-30 z-0 left-[30%] size-2 bg-yellow-400 dark:bg-yellow-500 animate-bounce rounded-full" />
        <div className="absolute top-24 z-0 left-[50%] size-2 bg-yellow-400 dark:bg-yellow-500 animate-bounce rounded-full" />
        <div className="absolute top-16 z-0 left-[70%] size-2 bg-yellow-400 dark:bg-yellow-500 animate-bounce rounded-full" />
      </motion.div>
    </div>
  )
}

export default OrderSuccess
