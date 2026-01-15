import { NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import type { NextRequest } from 'next/server'
import { Roles } from './lib/constants'
export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  const publicRoutes = ['/login', '/register', '/api/auth', '/favicon.ico', '/_next']

  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    if (
      pathname.startsWith(publicRoutes.at(0) as string) ||
      pathname.startsWith(publicRoutes.at(1) as string)
    ) {
      const token = await getToken({
        req,
        secret: process.env.AUTH_SECRET,
      })
      if (token) {
        return NextResponse.redirect(new URL('/', req.url))
      }
      return NextResponse.next()
    }
    return NextResponse.next()
  }

  const token = await getToken({
    req,
    secret: process.env.AUTH_SECRET,
  })

  if (!token) {
    const loginUrl = new URL('/login', req.url)
    loginUrl.searchParams.set('callbackUrl', req.url)
    return NextResponse.redirect(loginUrl)
  }
  const role = token.role
  // console.log({ role })
  

  if (pathname.includes('/user') && role !== Roles.USER)
    return NextResponse.redirect(new URL('/unauthorized', req.url))
  if (pathname.includes('/deliveryBoy') && role !== Roles.DELIVERYBOY)
    return NextResponse.redirect(new URL('/unauthorized', req.url))
  if (pathname.includes('/admin') && role !== Roles.ADMIN)
    return NextResponse.redirect(new URL('/unauthorized', req.url))

  return NextResponse.next()
}
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|robots.txt|sitemap.xml).*)'],
}
