import { HomeIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'

const Unauthorized = () => {
  return (
    <div className="h-screen flex gap-y-3 flex-col items-center justify-center">
      <h1 className="text-3xl text-red-600 font-bold">Access Denied 🚫</h1>
      <p className="text-gray-700">You do not have permission to access this page</p>
      <Link
        className="text-white bg-primary flex items-center px-4 py-2 rounded-md font-bold  "
        href="/"
      >
        Back to Home
        <HomeIcon className="size-5 ml-2" />
      </Link>
    </div>
  )
}

export default Unauthorized
