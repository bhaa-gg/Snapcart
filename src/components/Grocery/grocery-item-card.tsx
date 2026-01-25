'use client'
import { IGrocery } from '@/models/grocery.model'
import React from 'react'
import { motion } from 'framer-motion'
import Image from 'next/image'
import { Button } from '../ui/button'
import { Minus, Plus, ShoppingCart } from 'lucide-react'
import { ICart } from '@/models/cart.model'

type GroceryItemCardProps = {
  grocery: IGrocery
  onAddToCart: (grocery: IGrocery) => void
  OnUpdateQuantity: (id: string, num: number) => void
  cartItem?: ICart | undefined
}
const GroceryItemCard = ({
  grocery,
  onAddToCart,
  cartItem,
  OnUpdateQuantity,
}: GroceryItemCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: false, amount: 0.3 }}
      className="
    bg-white dark:bg-zinc-900
    rounded-2xl overflow-hidden flex flex-col
    border border-gray-100 dark:border-zinc-800
    shadow-sm hover:shadow-xl dark:hover:shadow-black/60
    transition-all duration-300
  "
    >
      <div
        className="
      relative w-full aspect-4/3 overflow-hidden group
      bg-gray-50 dark:bg-zinc-800
    "
      >
        {grocery.image && (
          <Image
            className="
          object-contain p-4 transition-all duration-500
          group-hover:scale-105
        "
            src={grocery.image!}
            alt={grocery.name}
            sizes="(max-width: 768px) 100vw, 25vw"
            fill
          />
        )}

        <div
          className="
        absolute inset-0 opacity-0 group-hover:opacity-100
        transition-all duration-300
        bg-gradient-to-t from-black/10 dark:from-black/30 to-transparent
      "
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-medium mb-1 text-gray-500 dark:text-gray-400">
          {grocery.category}
        </p>

        <h3 className="text-lg font-semibold mb-1 text-gray-900 dark:text-gray-100">
          {grocery.name}
        </h3>

        <div className="flex items-center justify-between mt-2">
          <span
            className="
          text-xs font-medium px-2 py-1 rounded-full
          bg-gray-100 dark:bg-zinc-800
          text-gray-600 dark:text-gray-300
        "
          >
            {grocery.unit}
          </span>

          <span className="font-bold text-lg text-yellow-700 dark:text-yellow-400">
            ${grocery.price}
          </span>
        </div>

        {!cartItem ? (
          <Button
            onClick={() => onAddToCart(grocery)}
            className="
          h-10 mt-4 text-sm !cursor-pointer
          transition-all active:scale-95
          bg-yellow-600 hover:bg-yellow-700
          dark:bg-yellow-500 dark:hover:bg-yellow-400
          text-white
        "
          >
            <ShoppingCart />
            Add to Cart
          </Button>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="
          mt-4 flex items-center justify-center gap-4 h-10 rounded-lg px-4
          bg-yellow-50 dark:bg-yellow-500/10
          border border-yellow-200 dark:border-yellow-500/30
        "
          >
            <Button
              onClick={() => OnUpdateQuantity(cartItem._id.toString(), cartItem.quantity - 1)}
              className="
            size-7 rounded-full !cursor-pointer font-semibold
            bg-yellow-600 hover:bg-yellow-700
            dark:bg-yellow-500 dark:hover:bg-yellow-400
            text-white
          "
            >
              <Minus />
            </Button>

            <span className="text-sm font-semibold text-gray-800 dark:text-gray-100">
              {cartItem.quantity}
            </span>

            <Button
              onClick={() => OnUpdateQuantity(cartItem._id.toString(), cartItem.quantity + 1)}
              className="
            size-7 rounded-full !cursor-pointer font-semibold
            bg-yellow-600 hover:bg-yellow-700
            dark:bg-yellow-500 dark:hover:bg-yellow-400
            text-white
          "
            >
              <Plus />
            </Button>
          </motion.div>
        )}
      </div>
    </motion.div>
  )
}

export default GroceryItemCard
