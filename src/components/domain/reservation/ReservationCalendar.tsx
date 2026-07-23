'use client'
import { useState, useMemo } from 'react'
import {
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval,
  format, isSameMonth, isSameDay, isBefore, isAfter, isToday, addMonths, subMonths
} from 'date-fns'
import { es } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/utils/helpers'

interface ReservationCalendarProps {
  selectedDate: Date | null
  onDateSelect: (date: Date) => void
  unavailableDates?: string[]
  minDate?: Date
  maxDate?: Date
  className?: string
}

const ReservationCalendar = ({
  selectedDate,
  onDateSelect,
  unavailableDates = [],
  minDate,
  maxDate,
  className,
}: ReservationCalendarProps) => {
  const [currentMonth, setCurrentMonth] = useState(new Date())

  const days = useMemo(() => {
    const monthStart = startOfMonth(currentMonth)
    const monthEnd = endOfMonth(currentMonth)
    const calStart = startOfWeek(monthStart, { weekStartsOn: 1 })
    const calEnd = endOfWeek(monthEnd, { weekStartsOn: 1 })
    return eachDayOfInterval({ start: calStart, end: calEnd })
  }, [currentMonth])

  const dayNames = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']

  const isUnavailable = (date: Date) =>
    unavailableDates.some((d) => isSameDay(date, new Date(d)))

  const isDisabled = (date: Date) => {
    if (isUnavailable(date)) return true
    if (minDate && isBefore(date, minDate) && !isSameDay(date, minDate)) return true
    if (maxDate && isAfter(date, maxDate) && !isSameDay(date, maxDate)) return true
    return false
  }

  return (
    <div className={cn('rounded-xl border border-zinc-200 bg-white p-4 dark:border-zinc-700 dark:bg-zinc-800', className)}>
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCurrentMonth((m) => subMonths(m, 1))}
          className="rounded-lg p-1.5 text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <span className="text-sm font-semibold text-zinc-900 dark:text-white">
          {format(currentMonth, 'MMMM yyyy', { locale: es })}
        </span>
        <button
          type="button"
          onClick={() => setCurrentMonth((m) => addMonths(m, 1))}
          className="rounded-lg p-1.5 text-zinc-600 transition-colors hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-700"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {dayNames.map((name) => (
          <div key={name} className="py-1 text-center text-xs font-medium text-zinc-500 dark:text-zinc-400">
            {name}
          </div>
        ))}
        {days.map((day) => {
          const disabled = isDisabled(day)
          const selected = selectedDate ? isSameDay(day, selectedDate) : false
          const today = isToday(day)
          const sameMonth = isSameMonth(day, currentMonth)
          return (
            <button
              key={day.toISOString()}
              type="button"
              disabled={disabled}
              onClick={() => onDateSelect(day)}
              className={cn(
                'rounded-lg py-1.5 text-sm transition-colors',
                !sameMonth && 'text-zinc-300 dark:text-zinc-600',
                sameMonth && !disabled && !selected && 'text-zinc-900 hover:bg-zinc-100 dark:text-white dark:hover:bg-zinc-700',
                disabled && 'cursor-not-allowed text-zinc-300 dark:text-zinc-600',
                selected && 'bg-emerald-600 text-white hover:bg-emerald-700',
                today && !selected && 'ring-1 ring-emerald-500'
              )}
            >
              {format(day, 'd')}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default ReservationCalendar
