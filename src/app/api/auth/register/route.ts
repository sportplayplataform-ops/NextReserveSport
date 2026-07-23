import { NextResponse } from 'next/server'
import { users, User } from '@/data/users'

export async function POST(request: Request) {
  const body = await request.json()
  const { email, password, name, role, ...rest } = body

  const existingUser = users.find((u) => u.email === email)
  if (existingUser) {
    return NextResponse.json({ error: 'El email ya está registrado' }, { status: 409 })
  }

  const newId = users.length > 0 ? Math.max(...users.map((u) => u.id)) + 1 : 1

  const newUser: User = {
    id: newId,
    email,
    password,
    name,
    role: role || 'player',
    ...rest,
  }

  users.push(newUser)

  const { password: _, ...userWithoutPassword } = newUser

  return NextResponse.json({
    user: userWithoutPassword,
    token: 'mock-jwt-token-' + newUser.id,
  }, { status: 201 })
}
