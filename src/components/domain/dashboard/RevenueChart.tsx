'use client'
import { useState } from 'react'
import { TrendingUp } from 'lucide-react'
import { cn, formatCurrency } from '@/utils/helpers'

interface RevenueDataPoint {
  label: string
  value: number
  color?: string
}

interface RevenueChartProps {
  data: RevenueDataPoint[]
  height?: number
  className?: string
}

const RevenueChart = ({ data, height = 250, className }: RevenueChartProps) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const maxValue = Math.max(...data.map((d) => d.value), 1)

  return (
    <div className={cn('rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-800', className)}>
      <div className="mb-4 flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-emerald-500" />
        <h3 className="text-sm font-semibold text-zinc-900 dark:text-white">Ingresos</h3>
      </div>
      <div className="relative" style={{ height }}>
        <div className="flex h-full items-end gap-2">
          {data.map((point, i) => {
            const pct = (point.value / maxValue) * 100
            const isHovered = hoveredIndex === i
            return (
              <div
                key={i}
                className="relative flex flex-1 flex-col items-center"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                {isHovered && (
                  <div className="absolute -top-8 z-10 whitespace-nowrap rounded-md bg-zinc-900 px-2 py-1 text-xs text-white dark:bg-zinc-100 dark:text-zinc-900">
                    {formatCurrency(point.value, 'COP')}
                  </div>
                )}
                <div
                  className="w-full rounded-t-md transition-all duration-200"
                  style={{
                    height: `${Math.max(pct, 2)}%`,
                    backgroundColor: point.color ?? '#10b981',
                    opacity: isHovered ? 1 : 0.8,
                  }}
                />
                <span className="mt-1 text-[10px] text-zinc-500 dark:text-zinc-400 truncate w-full text-center">
                  {point.label}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default RevenueChart
