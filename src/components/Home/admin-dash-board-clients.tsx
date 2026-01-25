'use client'
import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { AdminStatus, CharData } from '@/lib/constants'
import { ChartBarMixed } from './Chart'

type AdminDashBoardClientsProps = {
  earnings: {
    total: number
    last7Days: number
    today: number
  }
  status: AdminStatus[]
  charData: CharData[]
}

const AdminDashBoardClients = ({ earnings, status, charData }: AdminDashBoardClientsProps) => {
  const [Filter, setFilter] = useState<'last 7 days' | 'today' | 'total' | string>('today')
  const CurrentEarning =
    Filter == 'total'
      ? earnings.total
      : Filter == 'last 7 days'
        ? earnings.last7Days
        : earnings.today

  const title =
    Filter == 'total'
      ? 'Total Earnings'
      : Filter == 'last 7 days'
        ? 'Last 7 Days Earnings'
        : 'Today Earnings'

  return (
    <div className="w-[90%] md:w-[80%] space-y-6 mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10 text-center sm:text-left">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl md:text-4xl font-bold text-yellow-700 dark:text-yellow-400"
        >
          🏪 Admin Dashboard
        </motion.h1>

        <Select value={Filter} onValueChange={setFilter}>
          <SelectTrigger className="w-fit bg-white dark:bg-zinc-900 dark:border-zinc-700 dark:text-gray-100">
            <SelectValue placeholder="Select" />
          </SelectTrigger>
          <SelectContent className="dark:bg-zinc-900 dark:border-zinc-700">
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="last 7 days">Last 7 Days</SelectItem>
            <SelectItem value="total">Total</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-yellow-50 dark:bg-yellow-900/20 shadow-sm rounded-2xl p-6 text-center mb-10 border border-yellow-200 dark:border-yellow-800"
      >
        <h2 className="text-lg font-semibold mb-2 text-yellow-700 dark:text-yellow-400">{title}</h2>
        <p className="text-4xl font-extrabold text-yellow-800 dark:text-yellow-300">
          {CurrentEarning.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
        {status?.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: index * 0.1 }}
            className="bg-white dark:bg-zinc-900 shadow-md rounded-2xl p-5 flex items-center gap-4
            hover:shadow-lg transition-all border border-gray-100 dark:border-zinc-800"
          >
            <div className="bg-yellow-100 dark:bg-yellow-900/30 p-3 rounded-xl">{item.icon}</div>
            <div>
              <h2 className="text-sm font-semibold text-gray-600 dark:text-gray-400">
                {item.title}
              </h2>
              <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{item.value}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 rounded-2xl shadow-md p-5 mb-10">
        <h2 className="text-lg font-semibold text-gray-700 dark:text-gray-200 mb-4">
          📊 Order Overview (last 7 days)
        </h2>
        <ChartBarMixed data={charData} />
      </div>
    </div>
  )
}

export default AdminDashBoardClients
