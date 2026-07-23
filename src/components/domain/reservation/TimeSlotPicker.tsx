'use client'
import { useMemo } from 'react'
import { cn } from '@/utils/helpers'

interface TimeSlotPickerProps {
  selectedDate: Date | null
  selectedTime: string | null
  onTimeSelect: (time: string) => void
  availableSlots?: string[]
  companyId?: number
  className?: string
}

const generateDefaultSlots = (): string[] => {
  const slots: string[] = []
  for (let h = 6; h < 23; h++) {
    slots.push(`${String(h).padStart(2, '0')}:00`)
    slots.push(`${String(h).padStart(2, '0')}:30`)
  }
  return slots
}

const TimeSlotPicker = ({
  selectedDate,
  selectedTime,
  onTimeSelect,
  availableSlots,
  companyId,
  className,
}: TimeSlotPickerProps) => {
  const allSlots = useMemo(() => generateDefaultSlots(), [])

  const isAvailable = (slot: string) => {
    if (availableSlots) return availableSlots.includes(slot)
    return true
  }

  const morningSlots = allSlots.filter((s) => parseInt(s) < 12)
  const afternoonSlots = allSlots.filter((s) => parseInt(s) >= 12)

  if (!selectedDate) {
    return (
      <div className={cn('rounded-xl border border-zinc-200 bg-white p-6 text-center dark:border-zinc-700 dark:bg-zinc-800', className)}>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Selecciona una fecha para ver los horarios disponibles</p>
      </div>
    )
  }

  const renderSlotGrid = (slots: string[]) => (
    <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
      {slots.map((slot) => {
        const available = isAvailable(slot)
        const selected = selectedTime === slot
        return (
          <button
            key={slot}
            type="button"
            disabled={!available}
            onClick={() => onTimeSelect(slot)}
            className={cn(
              'rounded-lg py-2 text-sm font-medium transition-colors',
              available && !selected && 'border border-zinc-200 bg-white text-zinc-700 hover:border-emerald-300 hover:bg-emerald-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-emerald-500 dark:hover:bg-emerald-900/20',
              selected && 'bg-emerald-600 text-white',
              !available && 'cursor-not-allowed bg-zinc-100 text-zinc-300 dark:bg-zinc-800 dark:text-zinc-600'
            )}
          >
            {slot}
          </button>
        )
      })}
    </div>
  )

  return (
    <div className={cn('space-y-4', className)}>
      {!selectedTime && (
        <p className="text-sm text-zinc-500 dark:text-zinc-400">Selecciona un horario disponible</p>
      )}
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Mañana</h4>
        {renderSlotGrid(morningSlots)}
      </div>
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">Tarde / Noche</h4>
        {renderSlotGrid(afternoonSlots)}
      </div>
    </div>
  )
}

export default TimeSlotPicker
