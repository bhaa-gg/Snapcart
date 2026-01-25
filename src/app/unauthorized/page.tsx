import { HomeIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Unauthorized = () => {
  return (
    <div
      className="h-screen flex gap-y-3 flex-col items-center justify-center
                bg-white dark:bg-zinc-900"
    >
      <h1
        className="text-3xl font-bold
                 text-red-600 dark:text-red-500"
      >
        Access Denied 🚫
      </h1>

      <p className="text-gray-700 dark:text-gray-300">
        You do not have permission to access this page
      </p>

      <Link
        href="/"
        className="flex items-center px-4 py-2 rounded-md font-bold
               text-white
               bg-primary dark:bg-primary/90
               hover:opacity-90 transition"
      >
        Back to Home
        <HomeIcon className="size-5 ml-2" />
      </Link>
    </div>
  )
}

export default Unauthorized
