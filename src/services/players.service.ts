import apiClient from '@/lib/apiClient'
import { Player } from '@/data/players'

export async function getPlayers(params?: { sport?: string; city?: string }): Promise<Player[]> {
  const { data } = await apiClient.get('/players', { params })
  return data
}

export async function getPlayerById(id: number): Promise<Player> {
  const { data } = await apiClient.get(`/players/${id}`)
  return data
}

export async function getPlayerProfile(): Promise<Player> {
  const { data } = await apiClient.get('/players/profile')
  return data
}
