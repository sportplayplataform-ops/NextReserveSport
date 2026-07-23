import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { companies } from '@/data/companies'
import { getThemeComponent } from '@/components/domain/company/profile-themes'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const company = companies.find((c) => c.slug === slug)
  if (!company) return { title: 'Club no encontrado' }
  return {
    title: company.name,
    description: company.description.slice(0, 160),
  }
}

export default async function CompanyDetailPage({ params }: PageProps) {
  const { slug } = await params
  const company = companies.find((c) => c.slug === slug)
  if (!company) return notFound()

  const ThemeComponent = getThemeComponent(company.theme)

  return <ThemeComponent company={company} />
}
