import { useQuery } from '@tanstack/react-query'
import { getMe } from './meQueris'

export const useMe = () => {
  return useQuery({
    queryKey: ['me'],
    queryFn: getMe,
  })
}
