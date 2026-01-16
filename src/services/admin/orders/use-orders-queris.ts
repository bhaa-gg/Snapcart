import { useQuery } from '@tanstack/react-query'
import { getAdminOrders } from './ordersQueris'

export const useAdminOrders = () => {
  return useQuery({
    queryKey: ['orders-admin'],
    queryFn: getAdminOrders,
  })
}
