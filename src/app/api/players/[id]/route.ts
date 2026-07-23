import { NextResponse } from 'next/server'
import { players } from '@/data/players'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const playerId = parseInt(id, 10)

  const player = players.find((p) => p.id === playerId)

  if (!player) {
    return NextResponse.json({ error: 'Jugador no encontrado' }, { status: 404 })
  }

  return NextResponse.json({ data: player })
}
