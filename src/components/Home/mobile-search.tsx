'use client'
import React from 'react'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { Search } from 'lucide-react'
import { Input } from '../ui/input'
import { useQueryState } from 'nuqs'
const MobileSearch = () => {
  const [search, setSearch] = useQueryState('q', { defaultValue: '' })
  const HandleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const searchValue = search.trim().toLowerCase()
    if (!searchValue) return
    console.log(searchValue)
  }
  return (
    <Sheet>
      <SheetTrigger
        className="
      bg-white dark:bg-zinc-900
      md:hidden rounded-full
      hover:scale-105 transition-all
      shadow dark:shadow-zinc-900/40
      size-10 flex items-center justify-center
      border border-gray-200 dark:border-zinc-800
    "
      >
        <Search className="size-6 text-primary dark:text-yellow-400" />
      </SheetTrigger>

      <SheetContent
        side="top"
        className="
      md:hidden shadow-none
      flex flex-col items-center
      bg-transparent border-0
    "
      >
        <form
          onSubmit={HandleSubmit}
          className="
        flex mt-10 items-center
        rounded-full px-4 py-1 w-full max-w-lg
        bg-white dark:bg-zinc-900
        border border-primary dark:border-zinc-700
        shadow-md dark:shadow-zinc-900/40
      "
        >
          <Search className="size-5 mr-2 text-primary dark:text-yellow-400" />

          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search"
            className="
          w-full text-xs
          bg-transparent
          text-gray-800 dark:text-zinc-100
          placeholder:text-gray-400 dark:placeholder:text-zinc-500
          !outline-none !ring-0 !border-none shadow-none
        "
          />
        </form>
      </SheetContent>
    </Sheet>
  )
}

export default MobileSearch
