import { cn } from '@/utils/helpers'

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: 'h-4 w-4 border-2',
  md: 'h-8 w-8 border-[3px]',
  lg: 'h-12 w-12 border-4',
}

const Spinner = ({ size = 'md', className }: SpinnerProps) => (
  <div
    className={cn(
      'animate-spin rounded-full border-emerald-600 border-t-transparent',
      sizeMap[size],
      className
    )}
    role="status"
    aria-label="Loading"
  />
)

export { Spinner }
