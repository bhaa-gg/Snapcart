import { useQuery } from '@tanstack/react-query'
import { getOrders } from './ordersQueris'

export const useOrders = () => {
  return useQuery({
    queryKey: ['orders'],
    queryFn: getOrders,
  })
}
