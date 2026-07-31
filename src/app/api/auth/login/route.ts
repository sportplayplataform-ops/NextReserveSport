import { NextResponse } from 'next/server'
import { users } from '@/data/users'

export async function POST(request: Request) {
  const { email, password } = await request.json()

  const user = users.find((u) => u.email === email && u.password === password)

  if (!user) {
    return NextResponse.json({ error: 'Credenciales inválidas' }, { status: 401 })
  }

  const { password: _, ...userWithoutPassword } = user
  const token = 'mock-jwt-token-' + user.id

  const response = NextResponse.json({
    user: userWithoutPassword,
    token,
  })

  response.cookies.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  })

  return response
}
