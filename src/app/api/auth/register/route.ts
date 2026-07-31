import { NextResponse } from 'next/server'
import { users, User } from '@/data/users'
import { companies } from '@/data/companies'

export async function POST(request: Request) {
  const body = await request.json()
  const { email, password, name, role, slug, sportTypes, city, department, address, description, lat, lng, companyName, phone, ...rest } = body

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

  if (role === 'company_admin' && slug) {
    const companyId = companies.length > 0 ? Math.max(...companies.map((c) => c.id)) + 1 : 1
    companies.push({
      id: companyId,
      slug,
      name: companyName || name,
      description: description || '',
      logo: '',
      coverImage: '',
      sportTypes: sportTypes || [],
      address: address || '',
      city: city || '',
      department: department || '',
      lat: lat || 4.5709,
      lng: lng || -74.2973,
      phone: phone || '',
      email,
      rating: 0,
      reviewCount: 0,
      pricePerHour: 0,
      currency: 'COP',
      schedule: [
        { day: 'Lunes', open: '08:00', close: '18:00' },
        { day: 'Martes', open: '08:00', close: '18:00' },
        { day: 'Miércoles', open: '08:00', close: '18:00' },
        { day: 'Jueves', open: '08:00', close: '18:00' },
        { day: 'Viernes', open: '08:00', close: '18:00' },
        { day: 'Sábado', open: '09:00', close: '17:00' },
        { day: 'Domingo', open: '10:00', close: '16:00' },
      ],
      services: [],
      isActive: true,
      createdAt: new Date().toISOString(),
    })
  }

  const { password: _, ...userWithoutPassword } = newUser
  const token = 'mock-jwt-token-' + newUser.id

  const response = NextResponse.json({
    user: userWithoutPassword,
    token,
  }, { status: 201 })

  response.cookies.set('session', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24,
  })

  return response
}
