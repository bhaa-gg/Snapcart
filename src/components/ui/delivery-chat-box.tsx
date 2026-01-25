'use client'
import React, { useEffect, useRef, useState, useTransition } from 'react'
import { Input } from './input'
import { Button } from './button'
import { Send, Sparkle } from 'lucide-react'
import { getSocket } from '@/lib/socket'
import { MessageSchema } from '@/lib/schemas/message.scjemas'
import { toast } from 'sonner'
import { IMessage } from '@/models/message.model'
import { useMessageQueries } from '@/services/messages/useMessageQueries'
import { ChatSkeleton } from './ChatSkeleton'
import { AnimatePresence, motion } from 'framer-motion'
import { useQueryClient } from '@tanstack/react-query'
import axios from 'axios'

type DeliveryChatBoxProps = {
  orderId: string
  deliveryBoyId: string
  role: 'user' | 'delivery_boy'
}

const DeliveryChatBox = ({ orderId, deliveryBoyId, role }: DeliveryChatBoxProps) => {
  const [newMessage, setNewMessage] = useState<string>('')
  const [suggestion, setSuggestion] = useState<string[]>([])
  const charRef = useRef<HTMLDivElement>(null)
  const [pending, startTransition] = useTransition()
  const [pendingAi, startTransitionAi] = useTransition()

  const { data, isLoading, isError } = useMessageQueries(orderId)
  const queryClient = useQueryClient()

  const sendMessage = async () => {
    startTransition(() => {
      const socket = getSocket()
      const message = {
        roomId: orderId,
        text: newMessage,
        senderId: deliveryBoyId,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      }
      const validateData = MessageSchema.safeParse(message)

      if (!validateData.success) {
        toast.error(validateData.error.message, { position: 'top-center' })
        return
      }
      socket.emit('send-message', message)

      setNewMessage('')
    })
  }

  const getSuggestion = () => {
    startTransitionAi(async () => {
      const lastMessage = data
        ?.filter((message: IMessage) => message.senderId.toString() !== deliveryBoyId)
        .at(-1)

      console.log({ lastMessage, role })

      if (!lastMessage) {
        toast.error('No message found', { position: 'top-center' })
        return
      }

      await axios
        .post('/api/chat/ai-suggestion', { text: lastMessage.text, role })
        .then((res) => {
          const reply =
            res?.data?.data?.candidates?.[0]?.content?.parts?.[0]?.text ?? 'Hi, How can I help you?'
          const suggestions = reply.split(',').map((suggestion: string) => suggestion.trim())
          setSuggestion(suggestions)
        })
        .catch((err) => {
          console.log(err)
        })
    })
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  useEffect((): any => {
    const socket = getSocket()
    socket.emit('join-room', orderId)
    socket.on('send-message', (message: IMessage) => {
      if (message?.roomId?.toString() === orderId) {
        queryClient.setQueryData(['messages', orderId], (oldData: IMessage[] | undefined) => {
          console.log({ message })
          return [...(oldData || []), message]
        })
      }
    })
    return () => {
      socket.off('send-message')
    }
  }, [])
  useEffect(() => {
    if (!charRef.current) return

    charRef.current.scrollTo({
      top: charRef.current.scrollHeight,
      behavior: 'smooth',
    })
  }, [data?.length])

  if (isError) return <div>Error</div>
  if (isLoading) return <ChatSkeleton />
  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-lg dark:shadow-zinc-900/50 border border-gray-200 dark:border-zinc-800 p-4 h-[430px] flex flex-col">
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-700 dark:text-gray-300 font-semibold">
          Quick Replies
        </span>

        <Button
          loading={pendingAi}
          disabled={pendingAi}
          onClick={getSuggestion}
          className="rounded-full cursor-pointer flex text-xs items-center transition-all hover:scale-105 active:scale-95 bg-purple-100 text-purple-700 hover:bg-purple-200 dark:bg-purple-900/30 dark:text-purple-300 dark:hover:bg-purple-900/50"
        >
          <Sparkle className="size-3" /> Ai suggestion
        </Button>
      </div>

      {suggestion.length > 0 && (
        <div className="flex gap-2 flex-wrap">
          {suggestion.map((item, index) => (
            <Button
              key={index}
              variant="outline"
              onClick={() => setNewMessage(item)}
              className="rounded-full text-xs cursor-pointer transition-all active:scale-95 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-zinc-700 hover:bg-gray-100 dark:hover:bg-zinc-800"
            >
              {item}
            </Button>
          ))}
        </div>
      )}

      <div ref={charRef} className="flex-1 overflow-y-auto p-2 space-y-3">
        <AnimatePresence>
          {data?.map((message: IMessage, index: number) => (
            <motion.div
              key={message?._id?.toString() ?? index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${
                message?.senderId?.toString() === deliveryBoyId ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`px-4 py-2 max-w-[75%] shadow rounded-2xl ${
                  message?.senderId?.toString() === deliveryBoyId
                    ? 'bg-yellow-600 text-white rounded-br-none'
                    : 'bg-gray-100 text-gray-800 rounded-bl-none dark:bg-zinc-800 dark:text-gray-200'
                }`}
              >
                <p>{message.text}</p>
                <p className="text-[10px] opacity-70 mt-1 text-right">{message.time}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <div className="flex gap-2 mt-3 border-t border-gray-200 dark:border-zinc-800 pt-3">
        <Input
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="Type a message"
          className="flex-1 h-10 bg-white dark:bg-zinc-800 text-gray-800 dark:text-gray-200 border-gray-300 dark:border-zinc-700 placeholder:text-gray-400 dark:placeholder:text-gray-500"
        />

        <Button
          loading={pending}
          disabled={pending || !newMessage}
          onClick={sendMessage}
          className="flex h-10 items-center justify-center text-white"
        >
          <Send className="size-5" />
        </Button>
      </div>
    </div>
  )
}

export default DeliveryChatBox
