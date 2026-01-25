'use client'
import React, { useEffect } from 'react'
import HeroSection from './hero-section'
import CategorySlider from './categry-slider'
import GroceryList from './grocery-list'
import { useCart } from '@/services/cart/useCartQueries'
import { useDispatch } from 'react-redux'
import { InitCart } from '@/redux/slices/cart.slice'

const UserDashBoard = () => {
  const { data } = useCart()
  const dispatch = useDispatch()
  useEffect(() => {
    console.log({ data })
    
    if (data) {
      console.log({ datas: data })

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
    <div className="space-y-10 ">
      <HeroSection />
      <CategorySlider />
      <GroceryList />
    </div>
  )
}

export default UserDashBoard
