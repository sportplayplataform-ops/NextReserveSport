'use client'
import { useState } from 'react'
import { Calendar, DollarSign, Activity, Users, FileText, Download } from 'lucide-react'
import { AuthGuard } from '@/components/layout/AuthGuard'
import { PageHeader } from '@/components/layout/PageHeader'
import { Sidebar } from '@/components/layout/Sidebar'
import StatsCard from '@/components/domain/dashboard/StatsCard'
import RevenueChart from '@/components/domain/dashboard/RevenueChart'
import OccupancyBar from '@/components/domain/dashboard/OccupancyBar'
import OnboardingTour from '@/components/dashboard/OnboardingTour'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { formatCurrency } from '@/utils/helpers'
import { generateReservationPdf } from '@/lib/examples/pdfExample'
import { exportReservationsToExcel } from '@/lib/examples/excelExample'

const mockRevenueData = [
  { label: 'Lun', value: 450000 },
  { label: 'Mar', value: 380000 },
  { label: 'Mié', value: 520000 },
  { label: 'Jue', value: 410000 },
  { label: 'Vie', value: 680000 },
  { label: 'Sáb', value: 820000 },
  { label: 'Dom', value: 590000 },
]

const courtOccupancy = [
  { label: 'Cancha 1', percentage: 78, capacity: 10, booked: 8 },
  { label: 'Cancha 2', percentage: 45, capacity: 10, booked: 5 },
  { label: 'Cancha 3', percentage: 92, capacity: 10, booked: 9 },
  { label: 'Cancha 4', percentage: 30, capacity: 10, booked: 3 },
]

const recentReservations = [
  { id: 1, player: 'Carlos Martínez', date: '2024-03-15', time: '14:00', court: 'Cancha 1', amount: 120000, status: 'confirmada' },
  { id: 2, player: 'María López', date: '2024-03-15', time: '16:00', court: 'Cancha 2', amount: 90000, status: 'pendiente' },
  { id: 3, player: 'Juan Ramírez', date: '2024-03-14', time: '10:00', court: 'Cancha 3', amount: 150000, status: 'completada' },
  { id: 4, player: 'Ana Ochoa', date: '2024-03-14', time: '18:00', court: 'Cancha 1', amount: 120000, status: 'confirmada' },
  { id: 5, player: 'David Pineda', date: '2024-03-13', time: '20:00', court: 'Cancha 4', amount: 80000, status: 'cancelada' },
]

const statusColors: Record<string, string> = {
  confirmada: 'text-emerald-600 bg-emerald-100 dark:bg-emerald-900/30 dark:text-emerald-400',
  pendiente: 'text-amber-600 bg-amber-100 dark:bg-amber-900/30 dark:text-amber-400',
  completada: 'text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400',
  cancelada: 'text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400',
}

export default function CompanyDashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const handleExportPdf = async () => {
    const blob = await generateReservationPdf({
      company: 'Canchas La 33',
      player: 'Carlos Martínez',
      date: '15/03/2024',
      time: '14:00',
      court: 'Cancha 1',
      amount: 120000,
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'reporte-reservas.pdf'
    link.click()
    URL.revokeObjectURL(url)
  }

  const handleExportExcel = () => {
    exportReservationsToExcel(
      recentReservations.map((r) => ({
        id: r.id,
        company: 'Canchas La 33',
        player: r.player,
        date: r.date,
        time: r.time,
        status: r.status,
        amount: r.amount,
      })),
      'reporte-reservas'
    )
  }

  return (
    <AuthGuard requiredRole="company_admin">
      <div className="flex min-h-screen bg-zinc-50 dark:bg-zinc-900">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1">
          <div className="p-6 lg:p-8">
            <PageHeader
              title="Dashboard"
              actions={
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" leftIcon={<FileText className="h-4 w-4" />} onClick={handleExportPdf}>
                    PDF
                  </Button>
                  <Button variant="outline" size="sm" leftIcon={<Download className="h-4 w-4" />} onClick={handleExportExcel}>
                    Excel
                  </Button>
                </div>
              }
            />

            <div id="stats-cards" className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatsCard
                title="Reservas Hoy"
                value={12}
                icon={<Calendar className="h-5 w-5" />}
                trend={{ value: 15, isPositive: true }}
              />
              <StatsCard
                title="Ingresos Hoy"
                value={formatCurrency(890000, 'COP')}
                icon={<DollarSign className="h-5 w-5" />}
                trend={{ value: 8, isPositive: true }}
              />
              <StatsCard
                title="Ocupación"
                value="61%"
                icon={<Activity className="h-5 w-5" />}
                description="Promedio general"
              />
              <StatsCard
                title="Jugadores Activos"
                value={48}
                icon={<Users className="h-5 w-5" />}
                trend={{ value: 12, isPositive: true }}
              />
            </div>

            <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
              <div id="revenue-chart" className="lg:col-span-2">
                <RevenueChart data={mockRevenueData} />
              </div>
              <div>
                <Card>
                  <CardHeader>
                    <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Ocupación por Cancha</h3>
                  </CardHeader>
                  <CardBody className="space-y-5">
                    {courtOccupancy.map((court) => (
                      <OccupancyBar
                        key={court.label}
                        label={court.label}
                        percentage={court.percentage}
                        capacity={court.capacity}
                        booked={court.booked}
                      />
                    ))}
                  </CardBody>
                </Card>
              </div>
            </div>

            <Card>
              <CardHeader>
                <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Reservas Recientes</h3>
              </CardHeader>
              <CardBody>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-zinc-200 dark:border-zinc-700">
                        <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Jugador</th>
                        <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Fecha</th>
                        <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Hora</th>
                        <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Cancha</th>
                        <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Monto</th>
                        <th className="px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400">Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentReservations.map((res) => (
                        <tr key={res.id} className="border-b border-zinc-100 dark:border-zinc-700/50">
                          <td className="px-4 py-3 text-zinc-900 dark:text-white">{res.player}</td>
                          <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{res.date}</td>
                          <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{res.time}</td>
                          <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{res.court}</td>
                          <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{formatCurrency(res.amount, 'COP')}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-medium ${statusColors[res.status]}`}>
                              {res.status.charAt(0).toUpperCase() + res.status.slice(1)}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
      <OnboardingTour />
    </AuthGuard>
  )
}
