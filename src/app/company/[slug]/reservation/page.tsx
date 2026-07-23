'use client'
import { useState } from 'react'
import { AuthGuard } from '@/components/layout/AuthGuard'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardBody } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { useToast } from '@/components/ui/Toast'
import ReservationCalendar from '@/components/domain/reservation/ReservationCalendar'
import TimeSlotPicker from '@/components/domain/reservation/TimeSlotPicker'
import { createReservation } from '@/services/reservations.service'
import { generateReservationPdf } from '@/lib/examples/pdfExample'
import { FileText } from 'lucide-react'

const mockCompany = {
  name: 'Canchas La 33',
  sportType: 'Fútbol 5',
  pricePerHour: 120000,
}

export default function ReservationPage() {
  const toast = useToast()
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [selectedTime, setSelectedTime] = useState<string | null>(null)
  const [playerName, setPlayerName] = useState('')
  const [playerEmail, setPlayerEmail] = useState('')
  const [playerPhone, setPlayerPhone] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [confirmedReservation, setConfirmedReservation] = useState<any>(null)

  const handleConfirm = async () => {
    if (!selectedDate || !selectedTime) {
      toast.error('Selecciona una fecha y hora')
      return
    }
    if (!playerName || !playerEmail) {
      toast.error('Completa tus datos de contacto')
      return
    }
    setIsLoading(true)
    try {
      const reservation = await createReservation({
        companyId: 1,
        date: selectedDate.toISOString(),
        startTime: selectedTime,
        endTime: `${parseInt(selectedTime) + 1}:00`,
        sportType: mockCompany.sportType,
      })
      setConfirmedReservation(reservation)
      toast.success('Reserva confirmada exitosamente')
    } catch {
      toast.error('Error al crear la reserva')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDownloadPdf = async () => {
    const blob = await generateReservationPdf({
      company: mockCompany.name,
      player: playerName,
      date: selectedDate?.toLocaleDateString('es-CO'),
      time: selectedTime,
      court: mockCompany.sportType,
      amount: mockCompany.pricePerHour,
    })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `reserva-${selectedDate?.toISOString().slice(0, 10)}.pdf`
    link.click()
    URL.revokeObjectURL(url)
  }

  if (confirmedReservation) {
    return (
      <AuthGuard>
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
          <div className="mx-auto max-w-lg px-4 py-20 text-center">
            <div className="mb-6 text-6xl">🎉</div>
            <h1 className="mb-2 text-2xl font-bold text-zinc-900 dark:text-white">¡Reserva Confirmada!</h1>
            <p className="mb-8 text-zinc-600 dark:text-zinc-400">
              Tu reserva en {mockCompany.name} para el {selectedDate?.toLocaleDateString('es-CO')} a las {selectedTime} ha sido confirmada.
            </p>
            <Button leftIcon={<FileText className="h-4 w-4" />} onClick={handleDownloadPdf}>
              Descargar Recibo PDF
            </Button>
          </div>
        </div>
      </AuthGuard>
    )
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-zinc-50 py-8 dark:bg-zinc-900">
        <div className="mx-auto max-w-6xl px-4">
          <PageHeader title="Nueva Reserva" subtitle={mockCompany.name} />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              <ReservationCalendar
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
              />
              <TimeSlotPicker
                selectedDate={selectedDate}
                selectedTime={selectedTime}
                onTimeSelect={setSelectedTime}
              />
            </div>

            <div className="space-y-6">
              <Card>
                <CardBody>
                  <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">Resumen de Reserva</h3>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between">
                      <span className="text-zinc-500 dark:text-zinc-400">Club</span>
                      <span className="font-medium text-zinc-900 dark:text-white">{mockCompany.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500 dark:text-zinc-400">Deporte</span>
                      <span className="font-medium text-zinc-900 dark:text-white">{mockCompany.sportType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500 dark:text-zinc-400">Fecha</span>
                      <span className="font-medium text-zinc-900 dark:text-white">
                        {selectedDate ? selectedDate.toLocaleDateString('es-CO') : '—'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500 dark:text-zinc-400">Hora</span>
                      <span className="font-medium text-zinc-900 dark:text-white">{selectedTime || '—'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-500 dark:text-zinc-400">Precio por hora</span>
                      <span className="font-medium text-zinc-900 dark:text-white">$ {mockCompany.pricePerHour.toLocaleString('es-CO')}</span>
                    </div>
                    <hr className="border-zinc-200 dark:border-zinc-700" />
                    <div className="flex justify-between text-base">
                      <span className="font-semibold text-zinc-900 dark:text-white">Total</span>
                      <span className="font-bold text-emerald-600">$ {mockCompany.pricePerHour.toLocaleString('es-CO')}</span>
                    </div>
                  </div>
                </CardBody>
              </Card>

              <Card>
                <CardBody>
                  <h3 className="mb-4 text-lg font-semibold text-zinc-900 dark:text-white">Tus datos</h3>
                  <div className="space-y-4">
                    <Input label="Nombre" value={playerName} onChange={(e) => setPlayerName(e.target.value)} />
                    <Input label="Email" type="email" value={playerEmail} onChange={(e) => setPlayerEmail(e.target.value)} />
                    <Input label="Teléfono" value={playerPhone} onChange={(e) => setPlayerPhone(e.target.value)} />
                  </div>
                </CardBody>
              </Card>

              <Button
                className="w-full"
                size="lg"
                onClick={handleConfirm}
                isLoading={isLoading}
                disabled={!selectedDate || !selectedTime}
              >
                Confirmar Reserva
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AuthGuard>
  )
}
