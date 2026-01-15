import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Providers from '@/components/ui/Providers'
import StoreProvider from '@/redux/store-provider'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Snapcart | 10 Minutes grocery Delivery',
  description: '10 Minutes grocery Delivery App',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body
        className={`
    ${geistSans.variable} ${geistMono.variable}
    min-h-screen 
    bg-linear-to-b
    from-primary/40 to-white
my-5
    dark:to-zinc-950
  `}
      >
        <StoreProvider>
          <Providers attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
          </Providers>
        </StoreProvider>
      </body>
    </html>
  )
}
