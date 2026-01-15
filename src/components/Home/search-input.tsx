import { Search } from 'lucide-react'
import React from 'react'
import { Input } from '../ui/input'

const SearchInput = () => {
  return (
    <form className="hidden md:flex bg-white items-center rounded-full px-4 py-1 shadow-md max-w-lg w-1/2">
      <Search className="size-5 mr-2 text-gray-500" />
      <Input
        placeholder="Search"
        className="w-full placeholder:text-gray-400  !outline-none !ring-0 shadow-none !border-none  text-2xl "
      />
    </form>
  )
}

export default SearchInput
