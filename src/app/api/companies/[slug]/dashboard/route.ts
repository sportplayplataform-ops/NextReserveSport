import { NextResponse } from 'next/server'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params

  return NextResponse.json({
    totalReservations: 156,
    totalRevenue: 18750000,
    occupancyRate: 0.72,
    activePlayers: 48,
    reservationsByDay: [
      { date: '2024-01-15', count: 8 },
      { date: '2024-01-16', count: 12 },
      { date: '2024-01-17', count: 6 },
      { date: '2024-01-18', count: 15 },
      { date: '2024-01-19', count: 20 },
      { date: '2024-01-20', count: 25 },
      { date: '2024-01-21', count: 18 },
    ],
    revenueByMonth: [
      { month: 'Enero', amount: 3200000 },
      { month: 'Febrero', amount: 2800000 },
      { month: 'Marzo', amount: 3500000 },
      { month: 'Abril', amount: 4100000 },
      { month: 'Mayo', amount: 2900000 },
      { month: 'Junio', amount: 2245000 },
    ],
    occupancyByCourt: [
      { court: 'Cancha 1', percentage: 0.85 },
      { court: 'Cancha 2', percentage: 0.72 },
      { court: 'Cancha 3', percentage: 0.68 },
      { court: 'Cancha 4', percentage: 0.91 },
    ],
  })
}
