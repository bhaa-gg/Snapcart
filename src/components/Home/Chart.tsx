'use client'

import { Bar, BarChart, XAxis, YAxis } from 'recharts'

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'

type ChartBarProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data : any[]
}

const chartConfig = {
  orders: {
    label: 'Orders',
    color: 'var(--chart-1)',
  },
} satisfies ChartConfig

export function ChartBarMixed({ data }: ChartBarProps) {
  return (
    <ChartContainer config={chartConfig}>
      <BarChart accessibilityLayer data={data} layout="vertical" margin={{ left: 0 }}>
        {/* Days */}
        <YAxis dataKey="day" type="category" tickLine={false} tickMargin={10} axisLine={false} />

        {/* Orders count */}
        <XAxis dataKey="orders" type="number" hide />

        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />

        <Bar dataKey="orders" layout="vertical" radius={5} fill="var(--chart-1)" />
      </BarChart>
    </ChartContainer>
  )
}
