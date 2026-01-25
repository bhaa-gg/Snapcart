import { IOrder, IOrderItem } from '@/models/order.model'
import React from 'react'
import { motion } from 'framer-motion'
import { CreditCard, MapPin, Package, Phone, Truck, User, UserCheck } from 'lucide-react'
import { cardOrderStatus, OrderStatus, PaymentMethods } from '@/lib/constants'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

type AdminOrderCardProps = {
  order: IOrder
  handleChangeStatus: (orderId: string, status: OrderStatus) => void
}

const AdminOrderCard = ({ order, handleChangeStatus }: AdminOrderCardProps) => {
  const getStatusStyles = (status: OrderStatus) => {
    switch (order.status) {
      case OrderStatus.PENDING:
        return 'bg-yellow-100 text-yellow-700 '
      case OrderStatus.DELIVERED:
        return 'bg-green-100 text-green-700 '
      default:
        return 'bg-blue-100 text-blue-700 '
    }
  }
  return (
    <motion.div
      key={order._id.toString()}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="
    border border-gray-100 dark:border-zinc-800
    rounded-2xl
    bg-white dark:bg-zinc-900
    shadow-md hover:shadow-lg dark:hover:shadow-black/60
    transition-shadow duration-300
    p-6 overflow-hidden space-y-3
  "
    >
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="space-y-1 ">
          <p className="text-lg font-bold flex items-center gap-2 text-yellow-700 dark:text-yellow-400">
            <Package className="size-5" />
            Order #{order._id.toString().slice(-6)}
          </p>

          <span
            className={`inline-block text-xs font-semibold px-3 py-1 rounded-full border
          ${
            order.IsPaid
              ? 'bg-green-100 text-green-700 border-green-300 dark:bg-green-900/30 dark:text-green-400 dark:border-green-700'
              : 'bg-red-100 text-red-700 border-red-300 dark:bg-red-900/30 dark:text-red-400 dark:border-red-700'
          }
        `}
          >
            {order.IsPaid ? 'Paid' : 'Unpaid'}
          </span>

          <p className="text-sm text-gray-500 dark:text-gray-400">
            {new Date(order.createdAt).toDateString()}
          </p>

          <div className="mt-3 space-y-1 text-sm text-gray-700 dark:text-gray-300">
            <p className="flex items-center gap-2 font-semibold">
              <User className="size-4 text-yellow-600 dark:text-yellow-400" />
              {order.address.fullName}
            </p>
            <p className="flex items-center gap-2 font-semibold">
              <Phone className="size-4 text-yellow-600 dark:text-yellow-400" />
              {order.address.mobile}
            </p>
            <p className="flex items-center gap-2 font-semibold">
              <MapPin className="size-4 text-yellow-600 dark:text-yellow-400" />
              {order.address.fullAddress}
            </p>
          </div>

          <p className="mt-3 flex items-center gap-2 font-semibold text-gray-700 dark:text-gray-300">
            <CreditCard className="size-4 text-yellow-600 dark:text-yellow-400" />
            {order.paymentMethod === PaymentMethods.COD ? 'Cash on Delivery' : 'Online Payment'}
          </p>
        </div>

        <div className="flex flex-col items-start md:items-end gap-2">
          <span
            className={`text-xs font-semibold px-3 py-1 rounded-full capitalize ${getStatusStyles(
              order.status,
            )}`}
          >
            {order.status}
          </span>

          {order.status !== OrderStatus.DELIVERED && (
            <Select
              onValueChange={(status) =>
                handleChangeStatus(order._id.toString(), status as OrderStatus)
              }
              defaultValue={order.status}
            >
              <SelectTrigger className="w-[180px] capitalize dark:bg-zinc-800 dark:border-zinc-700 dark:text-gray-200">
                <SelectValue className="capitalize" placeholder={order.status || 'Change Status'} />
              </SelectTrigger>
              <SelectContent className="dark:bg-zinc-900 dark:border-zinc-700">
                {cardOrderStatus.map((status) => (
                  <SelectItem className="capitalize" key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
      </div>
      {order.assignedDeliveryBoy && (
        <div className="mt-4 bg-blue-50 border border-blue-200 rounded-2xl w-full p-4 flex items-center justify-between">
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
      )}

      <Accordion
        className="border-t border-gray-200 dark:border-zinc-800"
        type="single"
        collapsible
      >
        <AccordionItem value={`item-${order._id.toString()}`}>
          <AccordionTrigger className="text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-yellow-700 dark:hover:text-yellow-400">
            <span className="flex items-center gap-2">
              <Package className="size-4 text-yellow-600 dark:text-yellow-400" />
              View {order.items.length} items
            </span>
          </AccordionTrigger>

          <AccordionContent className="space-y-2">
            {order.items.map((item) => (
              <div
                key={item.grocery?._id?.toString()}
                className="
              flex justify-between items-center
              bg-gray-50 dark:bg-zinc-800
              hover:bg-gray-100 dark:hover:bg-zinc-700
              px-3 py-2 rounded-xl transition-all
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
        <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300">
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
    </motion.div>
  )
}

export default AdminOrderCard


