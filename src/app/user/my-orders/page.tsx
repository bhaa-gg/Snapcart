'use client'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'
import OrderList from './_components/order-list'

const MyOrders = () => {
  const router = useRouter()

  return (
    <div className=" bg-transparent min-h-screen w-full">
      <div className="max-w-3xl mx-auto px-4 pt-16 relative pb-10">
        <div className="fixed top-0 left-0 w-full z-50 backdrop-blur-lg border-b border-gray-200 dark:border-zinc-800 shadow-sm bg-white/70 dark:bg-zinc-900/70">
          <div className="max-w-3xl mx-auto flex items-center gap-4 px-4 py-3">
            <Button
              onClick={() => router.push('/')}
              className="rounded-full cursor-pointer border border-gray-200 dark:border-zinc-700 flex items-center justify-center"
              variant="ghost"
              size="icon"
            >
              <ArrowLeft className="size-5 text-yellow-700 dark:text-yellow-400" />
            </Button>

            <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">My Orders</h1>
          </div>
        </div>
        <OrderList />
      </div>
    </div>
  )
}

export default MyOrders
