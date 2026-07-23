import apiClient from '@/lib/apiClient'

export interface Reservation {
  id: number
  companyId: number
  companyName: string
  userId: number
  userName: string
  date: string
  startTime: string
  endTime: string
  sportType: string
  status: 'pending' | 'confirmed' | 'cancelled' | 'completed'
  totalPrice: number
  currency: string
  createdAt: string
}

export interface CreateReservationData {
  companyId: number
  date: string
  startTime: string
  endTime: string
  sportType: string
}

export async function getReservations(companyId?: number): Promise<Reservation[]> {
  const { data } = await apiClient.get('/api/reservations', { params: { companyId } })
  return data
}

export async function createReservation(data: CreateReservationData): Promise<Reservation> {
  const { data: response } = await apiClient.post('/api/reservations', data)
  return response
}

export async function cancelReservation(id: number): Promise<void> {
  await apiClient.put(`/api/reservations/${id}/cancel`)
}

export async function getReservationHistory(): Promise<Reservation[]> {
  const { data } = await apiClient.get('/api/reservations/history')
  return data
}
