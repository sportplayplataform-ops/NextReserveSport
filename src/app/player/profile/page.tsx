'use client'
import { useState } from 'react'
import Link from 'next/link'
import { AuthGuard } from '@/components/layout/AuthGuard'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardBody } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import PlayerAvatar from '@/components/domain/player/PlayerAvatar'
import { players } from '@/data/players'
import { formatDate, formatCurrency } from '@/utils/helpers'
import { MapPin, Trophy, Star, Map, ChevronDown, ChevronUp, Edit } from 'lucide-react'

const mockPlayer = players[0]

const mockReservations = [
  { id: 1, company: 'Canchas La 33', sport: 'Fútbol 5', date: '2024-03-10', time: '14:00', amount: 120000, status: 'completada' },
  { id: 2, company: 'Fútbol 5 El Poblado', sport: 'Fútbol 5', date: '2024-02-28', time: '18:00', amount: 130000, status: 'completada' },
  { id: 3, company: 'Polideportivo Los Olivos', sport: 'Fútbol', date: '2024-02-15', time: '10:00', amount: 100000, status: 'completada' },
  { id: 4, company: 'Canchas La 33', sport: 'Fútbol 5', date: '2024-01-20', time: '16:00', amount: 120000, status: 'cancelada' },
]

export default function PlayerProfilePage() {
  const [expandedId, setExpandedId] = useState<number | null>(null)
  const completedCount = mockReservations.filter((r) => r.status === 'completada').length
  const avgRating = mockPlayer.rating

  return (
    <AuthGuard>
      <div className="min-h-screen bg-zinc-50 py-8 dark:bg-zinc-900">
        <div className="mx-auto max-w-3xl px-4">
          <PageHeader
            title="Mi Perfil"
            actions={
              <Link href="/player/edit">
                <Button variant="secondary" size="sm" leftIcon={<Edit className="h-4 w-4" />}>
                  Editar Perfil
                </Button>
              </Link>
            }
          />

          <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
            <PlayerAvatar player={mockPlayer} size="lg" />
            <div className="text-center sm:text-left">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white">{mockPlayer.name}</h2>
              <p className="flex items-center justify-center gap-1 text-sm text-zinc-500 dark:text-zinc-400 sm:justify-start">
                <MapPin className="h-4 w-4" />
                {mockPlayer.city}
              </p>
              <div className="mt-2">
                <Badge variant="info" size="sm">{mockPlayer.level}</Badge>
              </div>
            </div>
          </div>

          <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card>
              <CardBody className="text-center">
                <Trophy className="mx-auto mb-2 h-6 w-6 text-emerald-600" />
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">{completedCount}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Partidos Jugados</p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="text-center">
                <Star className="mx-auto mb-2 h-6 w-6 text-amber-500" />
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">{avgRating.toFixed(1)}</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Rating Promedio</p>
              </CardBody>
            </Card>
            <Card>
              <CardBody className="text-center">
                <Map className="mx-auto mb-2 h-6 w-6 text-blue-500" />
                <p className="text-2xl font-bold text-zinc-900 dark:text-white">3</p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400">Canchas Visitadas</p>
              </CardBody>
            </Card>
          </div>

          <section className="mb-8">
            <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-white">Deportes Favoritos</h3>
            <div className="flex flex-wrap gap-2">
              {mockPlayer.favoriteSports.map((sport) => (
                <Badge key={sport} variant="default" size="md">{sport}</Badge>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-3 text-lg font-semibold text-zinc-900 dark:text-white">Historial de Reservas</h3>
            <div className="space-y-2">
              {mockReservations.map((res) => {
                const isExpanded = expandedId === res.id
                return (
                  <Card key={res.id} hoverable onClick={() => setExpandedId(isExpanded ? null : res.id)}>
                    <CardBody>
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-zinc-900 dark:text-white">{res.company}</p>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400">{res.sport}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-zinc-600 dark:text-zinc-400">{formatDate(res.date, 'dd/MM/yy')}</span>
                          {isExpanded ? <ChevronUp className="h-4 w-4 text-zinc-400" /> : <ChevronDown className="h-4 w-4 text-zinc-400" />}
                        </div>
                      </div>
                      {isExpanded && (
                        <div className="mt-3 border-t border-zinc-100 pt-3 text-sm dark:border-zinc-700">
                          <div className="flex justify-between">
                            <span className="text-zinc-500 dark:text-zinc-400">Hora</span>
                            <span className="text-zinc-900 dark:text-white">{res.time}</span>
                          </div>
                          <div className="flex justify-between mt-1">
                            <span className="text-zinc-500 dark:text-zinc-400">Monto</span>
                            <span className="text-zinc-900 dark:text-white">{formatCurrency(res.amount, 'COP')}</span>
                          </div>
                          <div className="flex justify-between mt-1">
                            <span className="text-zinc-500 dark:text-zinc-400">Estado</span>
                            <span className={`font-medium ${res.status === 'completada' ? 'text-emerald-600' : 'text-red-500'}`}>
                              {res.status.charAt(0).toUpperCase() + res.status.slice(1)}
                            </span>
                          </div>
                        </div>
                      )}
                    </CardBody>
                  </Card>
                )
              })}
            </div>
          </section>
        </div>
      </div>
    </AuthGuard>
  )
}
