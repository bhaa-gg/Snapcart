import { Search } from 'lucide-react'
import React from 'react'
import { Input } from '../ui/input'
import { useQueryState } from 'nuqs'

const SearchInput = () => {
  const [search, setSearch] = useQueryState('q', { defaultValue: '' })
  const HandleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const searchValue = search.trim().toLowerCase()
    if (!searchValue) return
    if(searchValue.endsWith(' ')) return
    setSearch(searchValue+' ')
  }
  return (
    <form
      onSubmit={HandleSubmit}
      className="
    hidden md:flex items-center
    bg-white dark:bg-zinc-900
    rounded-full px-4 py-1
    shadow-md dark:shadow-zinc-900/40
    border border-gray-200 dark:border-zinc-800
    max-w-lg w-1/2
  "
    >
      <Search className="size-5 mr-2 text-gray-500 dark:text-zinc-400" />

      <Input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search"
        className="
      w-full text-2xl
      bg-transparent
      text-gray-800 dark:text-zinc-100
      placeholder:text-gray-400 dark:placeholder:text-zinc-500
      !outline-none !ring-0 !border-none shadow-none
    "
      />
    </form>
  )
}

export default SearchInput
