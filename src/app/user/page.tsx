/* eslint-disable @typescript-eslint/no-explicit-any */
import { auth } from '@/auth'
import Nav from '@/components/Home/Nav'
import UserDashBoard from '@/components/Home/user-dash-board'
import GeoUpdater from '@/components/ui/geo-udapter'
import React from 'react'
const page = async () => {
  const session = await auth()
  console.log(session)

  return (
    <>
      <Nav user={session?.user as any} />
      <GeoUpdater userId={session?.user?.id.toString() ?? ''} />
      <div className="mt-24">
        <UserDashBoard />
      </div>
    </>
  )
}
export default page
