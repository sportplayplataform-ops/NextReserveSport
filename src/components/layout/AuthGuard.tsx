'use client'
import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/hooks/useAuth'
import { Spinner } from '@/components/ui/Spinner'
import { companies } from '@/data/companies'

interface AuthGuardProps {
  children: React.ReactNode
  requiredRole?: 'player' | 'company_admin' | 'super_admin'
  expectedCompanySlug?: string
}

const AuthGuard = ({ children, requiredRole, expectedCompanySlug }: AuthGuardProps) => {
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
      return
    }
    if (requiredRole === 'company_admin' && expectedCompanySlug && user) {
      const company = companies.find((c) => c.slug === expectedCompanySlug)
      if (!company || user.companyId !== company.id) {
        router.replace('/')
      }
    }
  }, [isLoading, isAuthenticated, user, requiredRole, router, expectedCompanySlug])

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  if (!isAuthenticated) return null

  if (requiredRole && user && user.role !== requiredRole) return null

  if (requiredRole === 'company_admin' && expectedCompanySlug && user) {
    const company = companies.find((c) => c.slug === expectedCompanySlug)
    if (!company || user.companyId !== company.id) return null
  }

  return <>{children}</>
}

export { AuthGuard }
