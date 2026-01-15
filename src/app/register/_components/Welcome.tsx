'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Bike, ShoppingBasket } from 'lucide-react'
import { Button } from '@/components/ui/button'

type WelcomeProps = {
  setStep: (num: number) => void
}

const MotionButton = motion(Button)
const Welcome = ({ setStep }: WelcomeProps) => {
  return (
    <div
      className="
    flex flex-col items-center justify-center min-h-screen text-center p-6
    bg-background text-foreground
  "
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2 }}
        className="flex items-center gap-3"
      >
        <ShoppingBasket className="size-10 text-primary" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary">SnapCart</h1>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, delay: 0.3 }}
        className="
      text-center max-w-lg text-lg mt-4 md:text-xl
      text-muted-foreground
    "
      >
        Your one-stop destination for fresh groceries, organic produce, and daily essentials
        delivered right to your doorstep.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="flex items-center gap-10 mt-10"
      >
        <ShoppingBasket className="size-24 md:size-32 drop-shadow-md text-primary" />
        <Bike className="size-24 md:size-32 drop-shadow-md text-muted-foreground" />
      </motion.div>

      <MotionButton
        variant="default"
        size="lg"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="
      font-semibold mt-10
      bg-primary text-primary-foreground
      hover:bg-primary/90
    "
        onClick={() => setStep(2)}
      >
        Next
        <ArrowRight className="ml-2 w-4 h-4" />
      </MotionButton>
    </div>
  )
}

export default Welcome
