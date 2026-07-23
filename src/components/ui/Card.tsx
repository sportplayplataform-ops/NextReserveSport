'use client'
import { cn } from '@/utils/helpers'

interface CardProps {
  variant?: 'default' | 'elevated' | 'bordered'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  className?: string
  children: React.ReactNode
  onClick?: () => void
  hoverable?: boolean
}

const paddingMap = {
  none: '',
  sm: 'p-3',
  md: 'p-5',
  lg: 'p-8',
}

const Card = ({
  variant = 'default',
  padding = 'md',
  className,
  children,
  onClick,
  hoverable = false,
}: CardProps) => (
  <div
    className={cn(
      'rounded-xl bg-white dark:bg-zinc-800',
      variant === 'default' && 'border border-zinc-200 dark:border-zinc-700',
      variant === 'elevated' && 'shadow-lg',
      variant === 'bordered' && 'border-2 border-zinc-200 dark:border-zinc-700',
      hoverable && 'cursor-pointer transition-shadow hover:shadow-md',
      paddingMap[padding],
      className
    )}
    onClick={onClick}
    role={onClick ? 'button' : undefined}
    tabIndex={onClick ? 0 : undefined}
    onKeyDown={onClick ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick() } : undefined}
  >
    {children}
  </div>
)

interface CardHeaderProps {
  className?: string
  children: React.ReactNode
}

const CardHeader = ({ className, children }: CardHeaderProps) => (
  <div className={cn('mb-4', className)}>
    {children}
  </div>
)

interface CardBodyProps {
  className?: string
  children: React.ReactNode
}

const CardBody = ({ className, children }: CardBodyProps) => (
  <div className={cn('', className)}>
    {children}
  </div>
)

interface CardFooterProps {
  className?: string
  children: React.ReactNode
}

const CardFooter = ({ className, children }: CardFooterProps) => (
  <div className={cn('mt-4 border-t border-zinc-200 pt-4 dark:border-zinc-700', className)}>
    {children}
  </div>
)

export { Card, CardHeader, CardBody, CardFooter }
