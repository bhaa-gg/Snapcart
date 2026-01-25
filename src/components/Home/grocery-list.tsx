'use client'
import React, { useEffect, useMemo, useState } from 'react'
import GroceryItemCard from '../Grocery/grocery-item-card'
import { useGroceries } from '@/services/grocery/use-grocery-queris'
import { IGrocery } from '@/models/grocery.model'
import { useDispatch, useSelector } from 'react-redux'
import {
  AddToCart,
  RemoveFromCart,
  syncCartUpdate,
  UpdateQuantity,
} from '@/redux/slices/cart.slice'
import { toast } from 'sonner'
import { RootState } from '@/redux/store'
import { GrocerySkeleton } from '../Grocery/grocery-skeleton'
import { useQueryState } from 'nuqs'

const GroceryList = () => {
  const [search, setSearch] = useQueryState('q', { defaultValue: '' })
  const { data: groceries, isError, isLoading } = useGroceries()
  const dispatch = useDispatch()
  const { cartData } = useSelector((state: RootState) => state.cart)

  const OnUpdateQuantity = (id: string, num: number) => {
    if (num == 0) {
      dispatch(RemoveFromCart(id))
      toast.success('Item removed from cart', { position: 'top-center' })
    } else {
      dispatch(UpdateQuantity({ id, num }))
    }
    dispatch(syncCartUpdate())
  }
  const addToCart = (grocery: IGrocery) => {
    if (cartData.length && cartData?.find((item) => item._id === grocery._id)) {
      toast.error('Item already added to cart')
      return
    }
    dispatch(AddToCart(grocery))
    toast.success(`${grocery.name} added to cart 🛒`, {
      description: `Category: ${grocery.category}`,
    })
    dispatch(syncCartUpdate())
  }

  const data = useMemo(() => {
    if (search.endsWith(' ') || search) {
      const newData = groceries?.filter(
        (item) =>
          item.name.trim().toLowerCase().includes(search.trim().toLowerCase()) ||
          item.category.trim().toLowerCase().includes(search.trim().toLowerCase()),
      )
      if (!newData?.length) return groceries
      return newData
    }
    return groceries
  }, [groceries, search])

  if (isLoading) {
    return (
      <div className="w-[90%] md:w-[80%] mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4  gap-6">
        {[...Array(8)].map((_, i) => (
          <GrocerySkeleton key={i} />
        ))}
      </div>
    )
  }
  if (!groceries || !groceries?.length || isError || !data) {
    return <div> No groceries found</div>
  }
  return (
    <div className="w-[90%] md:w-[80%] mx-auto  ">
      <h2 className="text-2xl md:text-3xl font-bold text-yellow-700 mb-6  text-center">
        Popular Grocery Items
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  md:grid-cols-3  gap-6">
        {data &&
          data.length > 0 &&
          data?.map((grocery) => (
            <GroceryItemCard
              onAddToCart={addToCart}
              OnUpdateQuantity={OnUpdateQuantity}
              cartItem={cartData?.find((item) => item._id === grocery._id)}
              key={grocery._id + ''}
              grocery={grocery}
            />
          ))}
      </div>
    </div>
  )
}

export default GroceryList
