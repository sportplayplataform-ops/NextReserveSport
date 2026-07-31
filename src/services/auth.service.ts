import apiClient from '@/lib/apiClient'
import { User } from '@/data/users'

export interface RegisterPlayerData {
  email: string
  password: string
  name: string
  phone?: string
  city?: string
  favoriteSports?: string[]
  level?: string
}

export interface RegisterCompanyData {
  email: string
  password: string
  name: string
  companyName?: string
  slug?: string
  phone?: string
  nit?: string
  businessName?: string
  address?: string
  city?: string
  department?: string
  description?: string
  sportTypes?: string[]
  lat?: number
  lng?: number
}

export async function login(email: string, password: string): Promise<{ user: User; token: string }> {
  const { data } = await apiClient.post('/auth/login', { email, password })
  return data
}

export async function registerPlayer(data: RegisterPlayerData): Promise<{ user: User; token: string }> {
  const { data: response } = await apiClient.post('/auth/register', { ...data, role: 'player' })
  return response
}

export async function registerCompany(data: RegisterCompanyData): Promise<{ user: User; token: string }> {
  const { data: response } = await apiClient.post('/auth/register', { ...data, role: 'company_admin' })
  return response
}

export function logout(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    fetch('/api/auth/logout', { method: 'POST' }).finally(() => {
      window.location.href = '/login'
    })
  }
}

export async function getCurrentUser(): Promise<User | null> {
  try {
    const { data } = await apiClient.get('/auth/me')
    return data
  } catch {
    return null
  }
}
