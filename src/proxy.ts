import { NextRequest, NextResponse } from 'next/server'

const protectedRoutes = [
  '/player/profile',
  '/player/edit',
]

const adminRoutes = [
  '/company/',
]

const publicRoutes = [
  '/login',
  '/register',
  '/search',
  '/about',
  '/api',
]

function isPublicCompanyPath(path: string): boolean {
  const segments = path.split('/').filter(Boolean)
  return (
    segments.length === 2 && segments[0] === 'company' ||
    (segments.length === 3 && segments[0] === 'company' && segments[2] === 'reservation')
  )
}

export function proxy(request: NextRequest) {
  const path = request.nextUrl.pathname
  const session = request.cookies.get('session')?.value

  const isProtectedProtected = protectedRoutes.some((r) => path.startsWith(r))
  const isAdmin = adminRoutes.some((r) => path.startsWith(r))
  const isPublic = publicRoutes.some((r) => path.startsWith(r))

  if (isProtectedProtected && !session) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  if (isAdmin && !session && !isPublicCompanyPath(path)) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|manifest.json|sw.js|.*\\.(?:png|jpg|jpeg|gif|webp|svg|ico)$).*)',
  ],
}