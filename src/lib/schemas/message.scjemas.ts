import { z } from 'zod'

export const MessageSchema = z.object({
  roomId: z.string().min(2, 'Room id is required'),
  text: z.string().min(2, 'Message must be at least 2 characters'),
  senderId: z.string().min(2, 'sender Id is required '),
  time: z.string(),
})


export type IMessageSchema = z.infer<typeof MessageSchema>