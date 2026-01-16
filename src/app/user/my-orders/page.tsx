'use client'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'
import OrderList from './_components/order-list'

const MyOrders = () => {
  const router = useRouter()

  return (
    <div className="bg-linear-to-b from-white to-gray-100 min-h-screen w-full">
      <div className="max-w-3xl mx-auto px-4 pt-16 relative pb-10">
        <div className="fixed top-0 left-0 w-full backdrop-blur-lg z-50 border-b shadow-sm bg-white/70">
          <div className="max-w-3xl mx-auto flex items-center gap-4 px-4 py-3 ">
            <Button
              onClick={() => router.push('/')}
              className="rounded-full cursor-pointer border flex items-center justify-center "
              variant="ghost"
              size="icon"
            >
              <ArrowLeft className="size-5 text-yellow-700 " />
            </Button>
            <h1 className="text-xl font-bold text-gray-800 ">My Orders</h1>
          </div>
        </div>
        <OrderList />
      </div>
    </div>
  )
}

export default MyOrders
