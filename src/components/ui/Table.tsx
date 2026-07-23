'use client'
import { cn } from '@/utils/helpers'
import { Spinner } from './Spinner'

export interface Column<T> {
  key: string
  header: string
  render?: (item: T, index: number) => React.ReactNode
}

interface TableProps<T> {
  columns: Column<T>[]
  data: T[]
  onRowClick?: (item: T) => void
  isLoading?: boolean
  emptyMessage?: string
  striped?: boolean
  className?: string
}

const Table = <T extends Record<string, unknown>>({
  columns,
  data,
  onRowClick,
  isLoading = false,
  emptyMessage = 'No data available',
  striped = false,
  className,
}: TableProps<T>) => {
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Spinner size="lg" />
      </div>
    )
  }

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-sm text-zinc-500 dark:text-zinc-400">
        {emptyMessage}
      </div>
    )
  }

  return (
    <div className={cn('w-full overflow-auto', className)}>
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-200 dark:border-zinc-700">
            {columns.map((col) => (
              <th
                key={col.key}
                className="whitespace-nowrap px-4 py-3 font-medium text-zinc-500 dark:text-zinc-400"
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={item.id as string || index}
              className={cn(
                'border-b border-zinc-100 transition-colors dark:border-zinc-700/50',
                striped && index % 2 === 0 && 'bg-zinc-50 dark:bg-zinc-800/50',
                onRowClick && 'cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800'
              )}
              onClick={() => onRowClick?.(item)}
              role={onRowClick ? 'button' : undefined}
              tabIndex={onRowClick ? 0 : undefined}
              onKeyDown={
                onRowClick
                  ? (e) => { if (e.key === 'Enter' || e.key === ' ') onRowClick(item) }
                  : undefined
              }
            >
              {columns.map((col) => (
                <td key={col.key} className="px-4 py-3 text-zinc-700 dark:text-zinc-300">
                  {col.render ? col.render(item, index) : (item[col.key] as React.ReactNode) || '-'}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export { Table }
