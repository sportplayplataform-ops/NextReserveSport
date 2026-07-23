import { NextResponse } from 'next/server'
import { companies } from '@/data/companies'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params

  const company = companies.find((c) => c.slug === slug)

  if (!company) {
    return NextResponse.json({ error: 'Empresa no encontrada' }, { status: 404 })
  }

  return NextResponse.json({ data: company })
}
