/* eslint-disable @next/next/no-img-element */
'use client'
import { Leaf, ShoppingBasket, Smartphone, Truck } from 'lucide-react'
import React, { useEffect, useRef, useState } from 'react'
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from '@/components/ui/carousel'
import Image from 'next/image'
import { Button } from '../ui/button'
import Autoplay from 'embla-carousel-autoplay'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'

const HeroSection = () => {
  const { userData } = useSelector((state: RootState) => state.user)
  const Slides = [
    {
      id: 1,
      title: 'Fresh Organic 🍀 ',
      subTitle: 'Farm-fresh fruits , vegetables, delivered to your doorstep',
      icon: <Leaf className="size-20 sm:size-28 text-primary drop-shadow-lg " />,
      btnText: 'Shop Now',
      bg: 'https://images.unsplash.com/photo-1533167751327-4091607cecc5?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 2,
      title: 'Fast & Reliable Delivery 🚛',
      subTitle: 'We deliver your groceries to your doorstep in no time',
      icon: <Truck className="size-20 sm:size-28 text-green-400 drop-shadow-lg " />,
      btnText: 'Order Now',
      bg: 'https://images.unsplash.com/photo-1683553170878-049f180627b0?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      id: 3,
      title: 'Shop Anytime, Anywhere 🌟',
      subTitle: 'easy and convenient online grocery shopping from anywhere in the world',
      icon: <Smartphone className="size-20 sm:size-28 text-blue-400 drop-shadow-lg " />,
      btnText: 'Get Started',
      bg: 'https://images.unsplash.com/photo-1569010585311-b5384146df5b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ]

  const [api, setApi] = useState<CarouselApi>()
  const [current, setCurrent] = useState(0)
  const autoplay = useRef(
    Autoplay({
      delay: 4000,
      stopOnInteraction: false,
    }),
  )
  useEffect(() => {
    if (!api) return
    api.on('select', () => {
      setCurrent(api.selectedScrollSnap())
    })
    return () => {
      api.off('select', () => {
        setCurrent(api.selectedScrollSnap())
      })
    }
  }, [api])

  return (
    <Carousel
      plugins={[autoplay.current]}
      setApi={setApi}
      className="w-[98%] mx-auto h-[85vh]  rounded-3xl overflow-hidden shadow-2xl "
    >
      <CarouselContent>
        {Slides.map((slide) => (
          <CarouselItem key={slide.id} className="relative h-[85vh]">
            <Image src={slide.bg} alt="bg" fill className="object-cover" priority />
            <div className="absolute flex gap-6 text-white  flex-col justify-center items-center  inset-0 bg-black/60 z-10">
              <div className="bg-white/10 backdrop-blur-md p-6  rounded-full shadow-lg">
                {slide.icon}
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold drop-shadow-lg tracking-tight ">
                {slide.title}
              </h1>
              <p className="text-lg sm:text-xl max-w-2xl text-gray-200 "> {slide.subTitle}</p>
              <Button className="cursor-pointer hover:scale-105 transition-all  active:scale-95 text-white">
                <ShoppingBasket className="size-5 " />
                {slide.btnText}
              </Button>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {Slides.map((_, i) => (
          <button
            key={i}
            onClick={() => api?.scrollTo(i)}
            className={`   cursor-pointer ${
              current === i ? 'bg-white w-6 h-2 rounded-full' : 'bg-white/50 w-2 h-2 rounded-full'
            } `}
          />
        ))}
      </div>
    </Carousel>
  )
}

export default HeroSection
