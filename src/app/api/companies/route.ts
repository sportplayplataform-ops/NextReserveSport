import { NextResponse } from 'next/server'
import { companies } from '@/data/companies'

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const sport = searchParams.get('sport')
  const city = searchParams.get('city')

  let filteredCompanies = [...companies]

  if (sport) {
    filteredCompanies = filteredCompanies.filter((c) =>
      c.sportTypes.some((s) => s.toLowerCase().includes(sport.toLowerCase()))
    )
  }

  if (city) {
    filteredCompanies = filteredCompanies.filter((c) =>
      c.city.toLowerCase().includes(city.toLowerCase())
    )
  }

  return NextResponse.json({
    data: filteredCompanies,
    total: filteredCompanies.length,
  })
}
