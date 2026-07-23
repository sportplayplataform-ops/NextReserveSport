import { cn } from '@/utils/helpers'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatsCardProps {
  title: string
  value: string | number
  icon: React.ReactNode
  trend?: {
    value: number
    isPositive: boolean
  }
  description?: string
  className?: string
}

const StatsCard = ({ title, value, icon, trend, description, className }: StatsCardProps) => (
  <div className={cn('rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-700 dark:bg-zinc-800', className)}>
    <div className="flex items-start justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400">
          {icon}
        </div>
        <div>
          <p className="text-xs font-medium text-zinc-500 dark:text-zinc-400">{title}</p>
          <p className="text-2xl font-bold text-zinc-900 dark:text-white">{value}</p>
        </div>
      </div>
      {trend && (
        <div className={cn(
          'flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
          trend.isPositive ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
        )}>
          {trend.isPositive ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
          <span>{trend.value}%</span>
        </div>
      )}
    </div>
    {description && (
      <p className="mt-2 text-xs text-zinc-400 dark:text-zinc-500">{description}</p>
    )}
  </div>
)

export default StatsCard
