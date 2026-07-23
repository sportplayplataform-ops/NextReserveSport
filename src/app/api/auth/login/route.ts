import { NextResponse } from 'next/server'
import { users } from '@/data/users'

export async function POST(request: Request) {
  const { email, password } = await request.json()

  const user = users.find((u) => u.email === email && u.password === password)

  if (!user) {
    return NextResponse.json({ error: 'Credenciales inválidas' }, { status: 401 })
  }

  const { password: _, ...userWithoutPassword } = user

  return NextResponse.json({
    user: userWithoutPassword,
    token: 'mock-jwt-token-' + user.id,
  })
}
