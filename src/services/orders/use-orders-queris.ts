import { useQuery } from '@tanstack/react-query'
import { getOrders, getOrdersById } from './ordersQueris'

export const useOrders = () => {
  return useQuery({
    queryKey: ['orders'],
    queryFn: getOrders,
  })
}

export const useOrderById = (id: string) => {
  return useQuery({
    queryKey: ['userOrderId', id],
    queryFn: () => getOrdersById(id),
  })
}
