'use client'
import React, { useEffect } from 'react'
import { Toaster } from '@/components/ui/sonner'
import { SessionProvider } from 'next-auth/react'
import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { useAppDispatch } from '@/redux/hooks'
import { useMe } from '@/services/me/use-me-queris'
import { setUserData } from '@/redux/slices/user.slice'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'

const Providers = ({ children, ...props }: React.ComponentProps<typeof NextThemesProvider>) => {
  const { data } = useMe()
  const dispatch = useAppDispatch()
  const user = useSelector((state: RootState) => state.user)

  useEffect(() => {
    if (user?.userData) return
    if (data?.user) {
      dispatch(setUserData(data.user))
    }
  }, [data?.user, dispatch])
  return (
    <NextThemesProvider {...props}>
      <SessionProvider>
        <Toaster />
        {children}
      </SessionProvider>
    </NextThemesProvider>
  )
}

export default Providers
