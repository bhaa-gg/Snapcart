'use client'
import React from 'react'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Search } from 'lucide-react'
import { Input } from '../ui/input'
const MobileSearch = () => {
  return (
    <Sheet>
      <SheetTrigger className="bg-white md:hidden rounded-full hover:scale-105 shadow transition-all size-10 flex items-center justify-center">
        <Search className="size-6  text-primary" />
      </SheetTrigger>
      <SheetContent
        className="h-1/2 md:hidden flex flex-col items-center   overflow-y-scroll"
        side="bottom"
      >
        <form className="flex mt-5 border border-primary bg-white items-center rounded-full px-4 py-1 shadow-md max-w-lg w-full">
          <Search className="size-5 mr-2 text-primary" />
          <Input
            placeholder="Search"
            className="w-full placeholder:text-gray-400  !outline-none !ring-0 shadow-none !border-none  text-2xl "
          />
        </form>
      </SheetContent>
    </Sheet>
  )
}

export default MobileSearch
