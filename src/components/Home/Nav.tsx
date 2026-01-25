'use client'
import { IUser } from '@/models/user.model'
import Link from 'next/link'
import React from 'react'

import SearchInput from './search-input'
import { Boxes, ClipboardCheck, LogOut, Menu, PlusCircle, ShoppingCart } from 'lucide-react'
import Image from 'next/image'
import { UserDropDown } from './user-drop-down'
import MobileSearch from './mobile-search'
import { Roles } from '@/lib/constants'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { Button } from '../ui/button'
import { signOut } from 'next-auth/react'
import { useSelector } from 'react-redux'
import { RootState } from '@/redux/store'
type NavProps = {
  user: IUser
}

const Nav = ({ user }: NavProps) => {
  const { cartData } = useSelector((state: RootState) => state.cart)
  return (
    <div
      className="
    fixed top-4 left-1/2 z-50 h-15 w-[95%] -translate-x-1/2
    flex items-center justify-between rounded-2xl px-4 md:px-8
    bg-gradient-to-r from-primary/90 to-primary/60 shadow-lg shadow-black/30
    transition-colors

    dark:from-zinc-900/90
    dark:to-zinc-800/70
    dark:shadow-black/60
  "
    >
      {/* Logo */}
      <Link
        href="/"
        className="
      text-2xl sm:text-3xl font-extrabold tracking-wide
      text-white transition-all hover:scale-105
      dark:text-zinc-100
    "
      >
        Snapcart
      </Link>

      {/* Search Input for User */}
      {user.role === Roles.USER && <SearchInput />}

      <div className="flex items-center gap-4 md:gap-6 relative">
        {/* User Role: USER */}
        {user.role === Roles.USER && (
          <>
            <div className="md:hidden block">
              <MobileSearch />
            </div>

            <Link
              href={cartData.length == 0 ? '/' : '/user/cart'}
              className="
            bg-background dark:bg-slate-900 relative rounded-full size-10 flex items-center justify-center
            shadow-md hover:scale-105 transition-all
          "
            >
              <ShoppingCart className="text-primary size-6" />
              {!!cartData.length && (
                <span className="absolute -top-1 -right-1 bg-red-500 size-5 z-10 inline-flex items-center justify-center rounded-full text-xs font-semibold shadow leading-6 text-white">
                  {cartData.length ?? 0}
                </span>
              )}
            </Link>
          </>
        )}

        {/* User Role: ADMIN */}
        {user.role === Roles.ADMIN && (
          <>
            <div className="hidden min-[850px]:flex items-center gap-4">
              <Link
                href="admin/add-grocery"
                className="
              flex items-center gap-2 text-primary px-4 py-2 font-semibold rounded-full transition-all
              hover:bg-yellow-100 dark:hover:bg-yellow-800 bg-white dark:bg-zinc-800
            "
              >
                <PlusCircle className="size-5" />
                Add Grocery
              </Link>
              <Link
                href="admin/view-grocery"
                className="
              flex items-center gap-2 text-primary px-4 py-2 font-semibold rounded-full transition-all
              hover:bg-yellow-100 dark:hover:bg-yellow-800 bg-white dark:bg-zinc-800
            "
              >
                <Boxes className="size-5" />
                View Grocery
              </Link>
              <Link
                href="/admin/manage-orders"
                className="
              flex items-center gap-2 text-primary px-4 py-2 font-semibold rounded-full transition-all
              hover:bg-yellow-100 dark:hover:bg-yellow-800 bg-white dark:bg-zinc-800
            "
              >
                <ClipboardCheck className="size-5" />
                Manage Orders
              </Link>
            </div>

            {/* Mobile Sheet */}
            <div className="min-[850px]:hidden">
              <Sheet>
                <SheetTrigger className="size-10 cursor-pointer bg-background dark:bg-slate-900 flex items-center justify-center rounded-full">
                  <Menu className="size-6 text-primary" />
                </SheetTrigger>

                <SheetContent className="bg-yellow-700 dark:bg-yellow-900" side="left">
                  <SheetHeader>
                    <SheetTitle className="text-2xl font-extrabold tracking-wide text-white/90">
                      Admin Panel
                    </SheetTitle>
                  </SheetHeader>

                  <div className="w-[90%] mx-auto space-y-5 transition-all">
                    {/* User Info */}
                    <div className="flex items-center gap-3 p-3 mt-3 rounded-xl bg-white/10 dark:bg-white/5 hover:bg-white/15 dark:hover:bg-white/10 shadow-inner transition-all">
                      <div className="relative size-12 rounded-full overflow-hidden border-2 border-border">
                        <Image
                          src={user.image ?? '/userPlaceholder.png'}
                          fill
                          className="object-cover rounded-full"
                          alt="user"
                        />
                      </div>
                      <div>
                        <h2 className="text-lg text-white font-semibold">{user.name}</h2>
                        <p className="text-xs text-yellow-200 capitalize tracking-wide">
                          {user.role}
                        </p>
                      </div>
                    </div>

                    {/* Admin Links */}
                    <div className="space-y-2">
                      <Link
                        href="admin/add-grocery"
                        className="
                      flex items-center gap-2 text-white p-3 font-semibold rounded-lg transition-all
                      hover:bg-white/20 bg-white/10 dark:hover:bg-white/20
                    "
                      >
                        <PlusCircle className="size-5" />
                        Add Grocery
                      </Link>
                      <Link
                        href="admin/view-grocery"
                        className="
                      flex items-center gap-2 text-white p-3 font-semibold rounded-lg transition-all
                      hover:bg-white/20 bg-white/10 dark:hover:bg-white/20
                    "
                      >
                        <Boxes className="size-5" />
                        View Grocery
                      </Link>
                      <Link
                        href="/admin/manage-orders"
                        className="
                      flex items-center gap-2 text-white p-3 font-semibold rounded-lg transition-all
                      hover:bg-white/20 bg-white/10 dark:hover:bg-white/20
                    "
                      >
                        <ClipboardCheck className="size-5" />
                        Manage Orders
                      </Link>
                    </div>

                    {/* Logout */}
                    <div className="border-t my-5 border-white/20">
                      <Button
                        variant={'link'}
                        onClick={() => signOut({ callbackUrl: '/' })}
                        className="text-red-300 dark:text-red-400 bottom-5 absolute cursor-pointer font-semibold hover:text-red-500 dark:hover:text-red-500"
                      >
                        <LogOut className="size-5 rotate-180 mr-2" />
                        Logout
                      </Button>
                    </div>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </>
        )}

        {/* User Dropdown & Mode Toggle */}
        <UserDropDown user={user} />
      </div>
    </div>
  )
}

export default Nav
