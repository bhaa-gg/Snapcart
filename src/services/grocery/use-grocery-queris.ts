import { useQuery } from '@tanstack/react-query'
import { getGroceries } from './groceryQueris'

export const useGroceries = () => {
  return useQuery({
    queryKey: ['groceries'],
    queryFn: getGroceries,
  })
}
