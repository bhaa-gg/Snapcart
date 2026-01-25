import { auth } from '@/auth'
import AdminDashBoard from '@/components/Home/admin-dash-board'
import DeliveryBoy from '@/components/Home/delivery-boy'
import EditRoleMobile from '@/components/Home/edit-role-mobile'
import Nav from '@/components/Home/Nav'
import UserDashBoard from '@/components/Home/user-dash-board'
import Footer from '@/components/ui/Footer'
import GeoUpdater from '@/components/ui/geo-udapter'
import { Roles } from '@/lib/constants'
import DbConnect from '@/lib/db'
import UserModel, { IUser } from '@/models/user.model'
import { redirect } from 'next/navigation'

export default async function Home() {
  await DbConnect()
  const session = await auth()
  const user: IUser | null = await UserModel.findOne({ email: session?.user?.email })

  if (!user) return redirect('/login')
  const InComplete = !user.mobile || !user.role || (!user.mobile && user.role == Roles.USER)
  if (InComplete) return <EditRoleMobile />

  return (
    <>
      <Nav user={user} />
      <GeoUpdater userId={user._id.toString()} />
      <div className="mt-24">
        {user.role === Roles.USER ? (
          <UserDashBoard />
        ) : user.role === Roles.ADMIN ? (
          <AdminDashBoard />
        ) : (
          <DeliveryBoy />
        )}
      </div>
      <Footer />
    </>
  )
}
