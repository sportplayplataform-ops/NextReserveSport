'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/hooks/useAuth'
import { Spinner } from '@/components/ui/Spinner'

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: 'player' | 'company_admin' | 'super_admin'
}

const AuthGuard = ({ children, requiredRole }: AuthGuardProps) => {
  const router = useRouter()
  const { isAuthenticated, isLoading, user } = useAuth()

  useEffect(() => {
    if (isLoading) return
    if (!isAuthenticated) {
      router.replace('/login')
      return
    }
    if (requiredRole && user && user.role !== requiredRole) {
      router.replace('/')
    }
  }, [isLoading, isAuthenticated, user, requiredRole, router])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!isAuthenticated) return null

  if (requiredRole && user && user.role !== requiredRole) return null

  return <>{children}</>
}

export { AuthGuard }
