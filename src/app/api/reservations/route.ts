import { NextResponse } from 'next/server'

export async function GET() {
  const reservations = [
    { id: 1, companyId: 1, companyName: 'Canchas La 33', userId: 4, userName: 'Carlos Andrés Martínez', date: '2024-01-15', startTime: '10:00', endTime: '11:00', sportType: 'Fútbol 5', status: 'confirmed', totalPrice: 120000, currency: 'COP', createdAt: '2024-01-10T08:00:00.000Z' },
    { id: 2, companyId: 1, companyName: 'Canchas La 33', userId: 4, userName: 'Carlos Andrés Martínez', date: '2024-01-18', startTime: '14:00', endTime: '15:00', sportType: 'Fútbol', status: 'completed', totalPrice: 120000, currency: 'COP', createdAt: '2024-01-12T10:00:00.000Z' },
    { id: 3, companyId: 2, companyName: 'Medellín Tenis Club', userId: 4, userName: 'Carlos Andrés Martínez', date: '2024-01-22', startTime: '08:00', endTime: '09:00', sportType: 'Tenis', status: 'confirmed', totalPrice: 150000, currency: 'COP', createdAt: '2024-01-14T07:30:00.000Z' },
    { id: 4, companyId: 3, companyName: 'Pádel Zone Cali', userId: 4, userName: 'Carlos Andrés Martínez', date: '2024-02-01', startTime: '16:00', endTime: '17:00', sportType: 'Pádel', status: 'pending', totalPrice: 90000, currency: 'COP', createdAt: '2024-01-20T12:00:00.000Z' },
    { id: 5, companyId: 1, companyName: 'Canchas La 33', userId: 4, userName: 'Carlos Andrés Martínez', date: '2024-02-05', startTime: '18:00', endTime: '19:00', sportType: 'Fútbol 5', status: 'confirmed', totalPrice: 120000, currency: 'COP', createdAt: '2024-01-22T15:00:00.000Z' },
    { id: 6, companyId: 6, companyName: 'Polideportivo Los Olivos', userId: 4, userName: 'Carlos Andrés Martínez', date: '2024-02-10', startTime: '07:00', endTime: '08:00', sportType: 'Fútbol', status: 'completed', totalPrice: 100000, currency: 'COP', createdAt: '2024-01-25T09:00:00.000Z' },
    { id: 7, companyId: 7, companyName: 'Fútbol 5 El Poblado', userId: 4, userName: 'Carlos Andrés Martínez', date: '2024-02-14', startTime: '20:00', endTime: '21:00', sportType: 'Fútbol 5', status: 'pending', totalPrice: 130000, currency: 'COP', createdAt: '2024-01-28T11:30:00.000Z' },
    { id: 8, companyId: 2, companyName: 'Medellín Tenis Club', userId: 4, userName: 'Carlos Andrés Martínez', date: '2024-02-20', startTime: '10:00', endTime: '11:00', sportType: 'Tenis', status: 'confirmed', totalPrice: 150000, currency: 'COP', createdAt: '2024-02-01T14:00:00.000Z' },
  ]

  return NextResponse.json({ data: reservations, total: reservations.length })
}
