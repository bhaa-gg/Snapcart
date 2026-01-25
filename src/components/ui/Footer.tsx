'use client'
import React from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from 'lucide-react'

const Footer = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="
    mt-20 text-white
    bg-gradient-to-r
    from-yellow-600 to-yellow-700
    dark:from-zinc-900 dark:to-zinc-800
  "
    >
      <div
        className="
      w-[90%] mx-auto md:w-[80%]
      py-10 grid grid-cols-1 md:grid-cols-3 gap-10
      border-b border-yellow-500/40 dark:border-zinc-700
    "
      >
        <div>
          <h2 className="text-2xl font-bold mb-3">SnapCart</h2>
          <p className="text-sm leading-relaxed text-yellow-100 dark:text-zinc-400">
            Your One Stop Online Grocery Store, We deliver fresh groceries, organic produce, and
            daily essentials to your doorstep.
          </p>
        </div>

        <div>
          <h2 className="text-3xl mb-3 font-semibold">Quick Links</h2>
          <ul className="space-y-2 text-sm text-yellow-100 dark:text-zinc-400">
            <li>
              <Link href="/" className="hover:text-white dark:hover:text-yellow-500 transition-all">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/cart"
                className="hover:text-white dark:hover:text-yellow-500 transition-all"
              >
                Cart
              </Link>
            </li>
            <li>
              <Link
                href="/my-orders"
                className="hover:text-white dark:hover:text-yellow-500 transition-all"
              >
                My Orders
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-lg font-semibold mb-3">Contact Us</h2>
          <ul className="space-y-2 text-sm text-yellow-100 dark:text-zinc-400">
            <li className="flex items-center gap-2">
              <MapPin size={16} /> <span>123 Main Street, Alexandria, Egypt</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> <span>01210031428</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} /> <span>01210031428</span>
            </li>
          </ul>

          <div className="flex gap-4 mt-4 text-yellow-100 dark:text-zinc-400">
            <Link href="https://www.facebook.com/" target="_blank">
              <Facebook className="size-5 hover:text-white dark:hover:text-yellow-500 transition-all" />
            </Link>
            <Link href="https://www.instagram.com/" target="_blank">
              <Instagram className="size-5 hover:text-white dark:hover:text-yellow-500 transition-all" />
            </Link>
            <Link href="https://www.twitter.com/" target="_blank">
              <Twitter className="size-5 hover:text-white dark:hover:text-yellow-500 transition-all" />
            </Link>
          </div>
        </div>
      </div>

      <div className="text-center py-4 text-sm bg-yellow-800/40 text-yellow-100 dark:bg-zinc-950 dark:text-zinc-500">
        &copy; {new Date().getFullYear()}{' '}
        <span className="font-semibold text-white dark:text-yellow-500">SnapCart</span>. All rights
        reserved
      </div>
    </motion.div>
  )
}

export default Footer
