import apiClient from '@/lib/apiClient'
import { Company, Schedule } from '@/data/companies'

export interface DashboardData {
  company: Company
  totalReservations: number
  totalRevenue: number
  activeReservations: number
  upcomingReservations: number
  averageRating: number
  recentReservations: {
    id: number
    playerName: string
    date: string
    time: string
    status: string
  }[]
  schedule: Schedule[]
}

export async function getCompanies(params?: { sport?: string; city?: string }): Promise<Company[]> {
  const { data } = await apiClient.get('/api/companies', { params })
  return data
}

export async function getCompanyBySlug(slug: string): Promise<Company> {
  const { data } = await apiClient.get(`/api/companies/${slug}`)
  return data
}

export async function getCompanyDashboard(slug: string): Promise<DashboardData> {
  const { data } = await apiClient.get(`/api/companies/${slug}/dashboard`)
  return data
}

export async function searchCompaniesByLocation(lat: number, lng: number, radius?: number): Promise<Company[]> {
  const { data } = await apiClient.get('/api/companies/search/location', { params: { lat, lng, radius } })
  return data
}
