'use client'
import React, { useEffect, useRef, useState } from 'react'
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'

import { Apple, Milk, Wheat, Cookie, Flame, Coffee, Heart, Home, Box, Baby } from 'lucide-react'
import { motion } from 'framer-motion'
import Autoplay from 'embla-carousel-autoplay'
const categories = [
  { id: 1, name: 'Fruits & Vegetables', icon: Apple, color: 'bg-green-100' },
  { id: 2, name: 'Dairy & Eggs', icon: Milk, color: 'bg-yellow-100' },
  { id: 3, name: 'Rice, Atta & Grains', icon: Wheat, color: 'bg-orange-100' },
  { id: 4, name: 'Snacks & Biscuits', icon: Cookie, color: 'bg-pink-100' },
  { id: 5, name: 'Spices & Masalas', icon: Flame, color: 'bg-red-100' },
  { id: 6, name: 'Beverages & Drinks', icon: Coffee, color: 'bg-blue-100' },
  { id: 7, name: 'Personal Care', icon: Heart, color: 'bg-purple-100' },
  { id: 8, name: 'Household Essentials', icon: Home, color: 'bg-lime-100' },
  { id: 9, name: 'Instant & Packaged Food', icon: Box, color: 'bg-teal-100' },
  { id: 10, name: 'Baby & Pet Care', icon: Baby, color: 'bg-rose-100' },
]
const CategorySlider = () => {
  const [api, setApi] = useState<CarouselApi>()
  const autoplay = useRef(
    Autoplay({
      delay: 4000,
      stopOnInteraction: false,
    }),
  )
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: false, amount: 0.5 }}
      className="
    w-[90%] mx-auto space-y-6 relative
    text-foreground
  "
    >
      <h2
        className="
      text-2xl md:text-3xl font-bold text-center
      text-primary
    "
      >
        🛒 Shop by Category
      </h2>

      <Carousel setApi={setApi} plugins={[autoplay.current]} className="w-full ">
        <CarouselContent className="-ml-1 active:cursor-grabbing cursor-grab space-x-6 py-4">
          {categories.map((category) => (
            <CarouselItem
              key={category.id}
              className={`
            basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/6
            flex flex-col items-center justify-center rounded-2xl
            shadow-md hover:shadow-xl transition-all 
            h-40 

            ${category.color}

            dark:bg-zinc-800
            dark:hover:bg-zinc-700
          `}
            >
              <div className="flex flex-col items-center justify-center p-5">
                <category.icon
                  className="
                size-10 mb-3
                text-primary
              "
                />
                <p
                  className="
                text-sm md:text-base text-center font-semibold
                text-muted-foreground select-none
              "
                >
                  {category.name}
                </p>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* <CarouselPrevious
          className="
        cursor-pointer transition-all
        bg-background border-0
        text-primary
        hover:bg-accent
      "
        />
        <CarouselNext
          className="
        cursor-pointer transition-all
        bg-background border-0
        text-primary
        hover:bg-accent
      "
        /> */}
      </Carousel>
    </motion.div>
  )
}

export default CategorySlider
