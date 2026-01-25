import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import Providers from '@/components/ui/Providers'
import StoreProvider from '@/redux/store-provider'
import ThemeToggle from '@/components/ui/mode-toggle'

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
    min-h-screen scroll-beauty 
    bg-linear-to-b
    from-primary/40 to-white
pt-6
    dark:to-zinc-950
  `}
      >
        <StoreProvider>
          <Providers attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
            <ThemeToggle />
          </Providers>
        </StoreProvider>
      </body>
    </html>
  )
}
