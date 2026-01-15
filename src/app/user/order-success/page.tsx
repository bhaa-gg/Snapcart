'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { CheckCircle } from 'lucide-react'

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
        <CheckCircle className="size-24 md:size-28 text-yellow-600" />
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: [0.3, 0.3, 0], scale: [1, 0.6, 1] }}
          transition={{ duration: 2, ease: 'easeInOut', repeat: Infinity }}
          className="absolute inset-0"
        >
          <div className="w-full blur-2xl  rounded-full  h-full bg-yellow-200 " />
        </motion.div>
      </motion.div>
      <motion.h1
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="text-3xl md:text-4xl font-bold text-yellow-700 mt-6"
      >
        Order Placed Successfully
      </motion.h1>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.6 }}
        className="mt-4  text-gray-300 leading-relaxed max-w-md"
      >
        Thank you for shopping with us! Your order has been placed and is being processed. You can
        track its progress in your <span className="font-semibold text-yellow-700">My Orders</span>{' '}
        section.
      </motion.p>
      
    </div>
  )
}

export default OrderSuccess
