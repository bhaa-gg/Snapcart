'use client'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { IUser } from '@/models/user.model'
import Link from 'next/link'
import { LogOut, Package } from 'lucide-react'
import { signOut } from 'next-auth/react'
import { Roles } from '@/lib/constants'

type UserDropDownProps = {
  user: IUser
}

export function UserDropDown({ user }: UserDropDownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className="cursor-pointer">
        <Avatar className="size-10">
          <AvatarImage src={user.image ?? '/userPH.png'} />
          <AvatarFallback className="font-semibold text-white border border-white bg-purple-600">
            {user.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        className="
      w-60 rounded-2xl px-2 py-4
      bg-background text-foreground shadow-lg
      border border-border
    "
        align="center"
      >
        {/* User Info */}
        <div className="flex items-center gap-3 px-3 py-2">
          <Avatar className="size-10">
            <AvatarImage src={user.image ?? '/userPH.png'} />
          </Avatar>
          <div>
            <p className="text-foreground text-sm capitalize font-semibold">
              {user.name} ({user.role})
            </p>
            <p className="text-muted-foreground capitalize text-xs">{user.email}</p>
          </div>
        </div>

        <DropdownMenuSeparator className="border-border" />

        {/* Menu Items */}
        <DropdownMenuGroup>
          {user.role === Roles.USER && (
            <>
              <DropdownMenuItem className="hover:bg-primary/20 transition-all">
                <Link href="/user/my-orders" className="flex items-center gap-2 w-full">
                  <Package className="size-5 text-primary" />
                  My Orders
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator className="border-border" />
            </>
          )}

          <DropdownMenuItem
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="flex cursor-pointer hover:bg-red-100 dark:hover:bg-red-900 transition-all items-center gap-2 w-full"
          >
            <LogOut className="size-5 text-red-400 dark:text-red-500" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
