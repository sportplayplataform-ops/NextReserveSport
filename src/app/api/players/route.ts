import { NextResponse } from 'next/server'
import { players } from '@/data/players'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sport = searchParams.get('sport')
  const city = searchParams.get('city')

  let filteredPlayers = [...players]

  if (sport) {
    filteredPlayers = filteredPlayers.filter((p) =>
      p.favoriteSports.some((s) => s.toLowerCase().includes(sport.toLowerCase()))
    )
  }

  if (city) {
    filteredPlayers = filteredPlayers.filter((p) =>
      p.city.toLowerCase().includes(city.toLowerCase())
    )
  }

  return NextResponse.json({
    data: filteredPlayers,
    total: filteredPlayers.length,
  })
}
