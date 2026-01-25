'use client'
import { IOrder, IOrderItem } from '@/models/order.model'
import React from 'react'
import { motion } from 'framer-motion'
import { OrderStatus, PaymentMethods } from '@/lib/constants'
import { CreditCard, MapPin, Package, Truck, UserCheck } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

type OrderCardProps = {
  order: IOrder
}

const OrderCard = ({ order }: OrderCardProps) => {
  const router = useRouter()
  const getStatusStyles = (status: OrderStatus) => {
    switch (order.status) {
      case OrderStatus.PENDING:
        return 'bg-yellow-100 text-yellow-700 border-yellow-300'
      case OrderStatus.OUTFORDELIVERY:
        return 'bg-blue-100 text-blue-700 border-blue-300'
      case OrderStatus.DELIVERED:
        return 'bg-green-100 text-green-700 border-green-300'
      case OrderStatus.CANCELLED:
        return 'bg-red-100 text-red-700 border-red-300'
      default:
        return 'bg-gray-100 text-gray-700 border-gray-300'
    }
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="
    border border-gray-100 dark:border-zinc-800
    rounded-2xl
    bg-white dark:bg-zinc-900
    shadow-md hover:shadow-lg dark:hover:shadow-black/60
    transition-shadow duration-300
    overflow-hidden
  "
    >
      <div
        className="
      flex flex-col md:flex-row justify-between items-start md:items-center gap-3
      border-b border-gray-100 dark:border-zinc-800
      px-5 py-4
      bg-linear-to-r from-yellow-50 to-white
      dark:from-zinc-800 dark:to-zinc-900
    "
      >
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
            order{' '}
            <span className="text-yellow-700 dark:text-yellow-400 font-bold">
              {order._id.toString().slice(-6)}
            </span>
          </h3>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
            {new Date(order?.createdAt).toLocaleString()}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {order.status !== OrderStatus.DELIVERED && (
            <span
              className={`px-3 py-1 text-xs border font-semibold rounded-full
          ${
            order.IsPaid
              ? 'bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700'
              : 'bg-red-100 text-red-700 border-red-300 dark:bg-red-900/30 dark:text-red-400 dark:border-red-700'
          }
        `}
            >
              {order.IsPaid ? 'Paid' : 'Unpaid'}
            </span>
          )}

          <span
            className={`px-3 py-1 text-xs border font-semibold rounded-full
          ${getStatusStyles(order.status)}
        `}
          >
            {order.status}
          </span>
        </div>
      </div>

      <div className="p-5 space-y-4">
        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm">
          {order.paymentMethod == PaymentMethods.COD ? (
            <div className="flex items-center gap-2 text-sm">
              <Truck className="size-4 text-yellow-600 dark:text-yellow-400" />
              Cash on Delivery
            </div>
          ) : (
            <div className="flex items-center gap-2 text-sm">
              <CreditCard className="size-4 text-yellow-600 dark:text-yellow-400" />
              Paid Online
            </div>
          )}
        </div>
        {order.assignedDeliveryBoy && order.status !== OrderStatus.DELIVERED && (
          <>
            <div className=" bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3 text-sm text-gray-700 ">
                <UserCheck className="size-4 text-blue-600 dark:text-blue-400" />
                <div className="font-semibold space-y-1 text-gray-800 ">
                  <p className="text-gray-600 text-xs">
                    Assigned : <span className="">{order.assignedDeliveryBoy.name}</span>
                  </p>
                  <p className="text-gray-600 text-xs">📞 {order.assignedDeliveryBoy.mobile}</p>
                </div>
              </div>
              <Button variant={'outline'}>
                <a href={`tel:${order.assignedDeliveryBoy.mobile}`}>Call</a>
              </Button>
            </div>
            <Button
              onClick={() => router.push('/user/track-order/' + order._id.toString())}
              className="h-10 cursor-pointer w-full  "
              variant="default"
            >
              <Truck /> Track Your Order
            </Button>
          </>
        )}

        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm">
          <MapPin className="size-4 text-yellow-600 dark:text-yellow-400" />
          <span className="truncate">{order.address.fullAddress}</span>
        </div>

        <Accordion
          className="border-t border-gray-200 dark:border-zinc-800"
          type="single"
          collapsible
        >
          <AccordionItem value={`item-${order._id.toString()}`}>
            <AccordionTrigger className="text-sm! font-medium transition-all text-gray-700 dark:text-gray-300 hover:text-yellow-700 dark:hover:text-yellow-400">
              <span className="flex items-center gap-2">
                <Package className="size-4 text-yellow-600 dark:text-yellow-400" />
                View {order?.items?.length} items
              </span>
            </AccordionTrigger>

            <AccordionContent className="space-y-2">
              {order?.items.map((item: IOrderItem) => (
                <div
                  key={item?.grocery?._id?.toString()}
                  className="
                flex justify-between items-center
                bg-gray-50 dark:bg-zinc-800
                hover:bg-gray-100 dark:hover:bg-zinc-700
                px-3 py-2 transition-all rounded-xl
              "
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={item.image ?? ''}
                      alt={item.name}
                      width={48}
                      height={48}
                      className="size-12 rounded-lg object-cover border border-gray-200 dark:border-zinc-700"
                    />
                    <div>
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-100">
                        {item.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {item.quantity} x {item.unit}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                    {Number(+item.price * item.quantity).toLocaleString('en-US', {
                      style: 'currency',
                      currency: 'USD',
                    })}
                  </p>
                </div>
              ))}
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        <div className="border-t border-gray-200 dark:border-zinc-800 pt-3 flex items-center justify-between text-sm font-semibold text-gray-800 dark:text-gray-100">
          <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 text-sm">
            <Truck className="size-4 text-yellow-600 dark:text-yellow-400" />
            Delivery:
            <span className="font-bold text-yellow-700 dark:text-yellow-400">{order.status}</span>
          </div>

          <div>
            Total:{' '}
            <span className="font-bold text-yellow-700 dark:text-yellow-400">
              {order.totalAmount.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
              })}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default OrderCard
