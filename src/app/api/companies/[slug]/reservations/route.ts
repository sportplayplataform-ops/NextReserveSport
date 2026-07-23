import { NextResponse } from 'next/server'

const mockReservations = [
  { id: 1, date: '2024-01-15', time: '10:00', playerName: 'Carlos Martínez', playerEmail: 'carlos@email.com', playerPhone: '+57 310 555 0101', status: 'confirmed', totalPrice: 120000 },
  { id: 2, date: '2024-01-15', time: '12:00', playerName: 'María López', playerEmail: 'maria@email.com', playerPhone: '+57 300 555 0202', status: 'confirmed', totalPrice: 120000 },
  { id: 3, date: '2024-01-16', time: '09:00', playerName: 'Juan Ramírez', playerEmail: 'juan@email.com', playerPhone: '+57 320 555 0303', status: 'completed', totalPrice: 120000 },
  { id: 4, date: '2024-01-16', time: '14:00', playerName: 'Ana Ochoa', playerEmail: 'ana@email.com', playerPhone: '+57 301 555 0404', status: 'confirmed', totalPrice: 120000 },
  { id: 5, date: '2024-01-17', time: '11:00', playerName: 'Andrés Rojas', playerEmail: 'andres@email.com', playerPhone: '+57 315 555 0505', status: 'pending', totalPrice: 120000 },
  { id: 6, date: '2024-01-17', time: '16:00', playerName: 'Laura Gómez', playerEmail: 'laura@email.com', playerPhone: '+57 310 555 0606', status: 'confirmed', totalPrice: 120000 },
  { id: 7, date: '2024-01-18', time: '08:00', playerName: 'David Pineda', playerEmail: 'david@email.com', playerPhone: '+57 322 555 0707', status: 'cancelled', totalPrice: 120000 },
  { id: 8, date: '2024-01-18', time: '15:00', playerName: 'Valentina Restrepo', playerEmail: 'valentina@email.com', playerPhone: '+57 304 555 0808', status: 'confirmed', totalPrice: 120000 },
  { id: 9, date: '2024-01-19', time: '10:00', playerName: 'Santiago Herrera', playerEmail: 'santiago@email.com', playerPhone: '+57 318 555 0909', status: 'pending', totalPrice: 120000 },
  { id: 10, date: '2024-01-19', time: '13:00', playerName: 'Camila Torres', playerEmail: 'camila@email.com', playerPhone: '+57 300 555 1010', status: 'confirmed', totalPrice: 120000 },
]

let nextReservationId = 11

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params

  return NextResponse.json({
    data: mockReservations,
    companySlug: slug,
    total: mockReservations.length,
  })
}

export async function POST(
  request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const body = await request.json()
  const { date, time, playerName, playerEmail, playerPhone } = body

  const newReservation = {
    id: nextReservationId++,
    date,
    time,
    playerName,
    playerEmail,
    playerPhone,
    status: 'pending',
    totalPrice: 120000,
  }

  mockReservations.push(newReservation)

  return NextResponse.json({ data: newReservation, companySlug: slug }, { status: 201 })
}
