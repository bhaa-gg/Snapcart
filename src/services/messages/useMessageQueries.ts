import { useQuery } from '@tanstack/react-query'
import { getMessages } from './messageQueries'

export const useMessageQueries = (roomId: string) => {
  return useQuery({
    queryKey: ['messages', roomId],
    queryFn: () => getMessages(roomId),
  })
}
