import { cn } from '@/utils/helpers'

interface OccupancyBarProps {
  label: string
  percentage: number
  capacity: number
  booked: number
  color?: string
  className?: string
}

const getBarColor = (pct: number, customColor?: string) => {
  if (customColor) return customColor
  if (pct < 50) return 'bg-emerald-500'
  if (pct <= 80) return 'bg-amber-500'
  return 'bg-red-500'
}

const getTextColor = (pct: number) => {
  if (pct < 50) return 'text-emerald-600 dark:text-emerald-400'
  if (pct <= 80) return 'text-amber-600 dark:text-amber-400'
  return 'text-red-600 dark:text-red-400'
}

const OccupancyBar = ({ label, percentage, capacity, booked, color, className }: OccupancyBarProps) => {
  const clampedPct = Math.min(Math.max(percentage, 0), 100)
  const barColor = getBarColor(clampedPct, color)
  const textColor = getTextColor(clampedPct)

  return (
    <div className={cn('space-y-1.5', className)}>
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-zinc-900 dark:text-white">{label}</span>
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          {booked} / {capacity}
        </span>
      </div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700">
        <div
          className={cn('h-full rounded-full transition-all duration-500', barColor)}
          style={{ width: `${clampedPct}%` }}
        />
      </div>
      <div className={cn('text-xs font-medium', textColor)}>
        {clampedPct.toFixed(0)}% ocupado
      </div>
    </div>
  )
}

export default OccupancyBar
