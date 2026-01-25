import { useQuery } from '@tanstack/react-query'
import { getAssignedOrders } from './delivery-boy-queries'

export const useDeliveryBoyOrders = () => {
  return useQuery({
    queryKey: ['orders-delivery-boy'],
    queryFn: getAssignedOrders,
  })
}
