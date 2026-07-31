'use client'
import { useState, useRef, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { cn } from '@/utils/helpers'
import { useAuth } from '@/lib/hooks/useAuth'
import { Menu, X, User, LogOut, Calendar, ChevronDown, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Avatar } from '@/components/ui/Avatar'
import { companies } from '@/data/companies'

const navLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Buscar Canchas', href: '/search/companies' },
  { label: 'Buscar Jugadores', href: '/search/players' },
  { label: 'About', href: '/about' },
]

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const profileHref = useMemo(() => {
    if (!user) return '/login'
    if (user.role === 'company_admin' && user.companyId) {
      const company = companies.find((c) => c.id === user.companyId)
      return company ? `/company/${company.slug}/dashboard` : '/player/profile'
    }
    if (user.role === 'super_admin') {
      const firstCompany = companies[0]
      return firstCompany ? `/company/${firstCompany.slug}/dashboard` : '/player/profile'
    }
    return '/player/profile'
  }, [user])

  const companyPageHref = useMemo(() => {
    if (!user) return null
    if (user.role === 'company_admin' && user.companyId) {
      const company = companies.find((c) => c.id === user.companyId)
      return company ? `/company/${company.slug}` : null
    }
    if (user.role === 'super_admin') {
      const firstCompany = companies[0]
      return firstCompany ? `/company/${firstCompany.slug}` : null
    }
    return null
  }, [user])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <nav className="sticky top-0 z-50 border-b border-zinc-200 bg-white shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="text-xl font-bold text-emerald-700">
          NextReserveSport
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-emerald-700"
            >
              {link.label}
            </Link>
          ))}
          {companyPageHref && (
            <Link
              href={companyPageHref}
              className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-600"
            >
              Mi Empresa
            </Link>
          )}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated && user ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 rounded-full p-1 transition-colors hover:bg-zinc-100"
              >
                <Avatar name={user.name} size="sm" />
                <span className="hidden text-sm font-medium text-zinc-700 lg:inline">
                  {user.name}
                </span>
                <ChevronDown
                  className={cn(
                    'hidden h-4 w-4 text-zinc-500 transition-transform lg:block',
                    dropdownOpen && 'rotate-180'
                  )}
                />
              </button>
              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-lg border border-zinc-200 bg-white py-1 shadow-lg">
                  <Link
                    href={profileHref}
                    onClick={() => setDropdownOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-zinc-700 transition-colors hover:bg-zinc-50"
                  >
                    {user?.role === 'company_admin' || user?.role === 'super_admin' ? (
                      <LayoutDashboard className="h-4 w-4" />
                    ) : (
                      <User className="h-4 w-4" />
                    )}
                    {user?.role === 'company_admin' || user?.role === 'super_admin' ? 'Panel' : 'Perfil'}
                  </Link>
                  <hr className="my-1 border-zinc-200" />
                  <button
                    onClick={() => {
                      setDropdownOpen(false)
                      logout()
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Cerrar Sesión
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="sm">Iniciar Sesión</Button>
              </Link>
              <Link href="/register/player">
                <Button variant="primary" size="sm">Registrarse</Button>
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex items-center justify-center rounded-lg p-2 text-zinc-600 transition-colors hover:bg-zinc-100 md:hidden"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-zinc-200 bg-white md:hidden">
          <div className="space-y-1 px-4 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-2 text-sm font-medium text-zinc-600 transition-colors hover:bg-zinc-50 hover:text-emerald-700"
              >
                {link.label}
              </Link>
            ))}
            {companyPageHref && (
              <Link
                href={companyPageHref}
                onClick={() => setMobileOpen(false)}
                className="block rounded-md px-3 py-2 text-sm font-medium text-emerald-700 transition-colors hover:bg-emerald-50"
              >
                Mi Empresa
              </Link>
            )}
          </div>
          <div className="border-t border-zinc-200 px-4 py-3">
            {isAuthenticated && user ? (
              <div className="space-y-2">
                <div className="flex items-center gap-3 px-3 py-2">
                  <Avatar name={user.name} size="sm" />
                  <span className="text-sm font-medium text-zinc-700">{user.name}</span>
                </div>
                <Link
                  href={profileHref}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-zinc-600 transition-colors hover:bg-zinc-50"
                >
                  {user?.role === 'company_admin' || user?.role === 'super_admin' ? (
                    <LayoutDashboard className="h-4 w-4" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                  {user?.role === 'company_admin' || user?.role === 'super_admin' ? 'Panel' : 'Perfil'}
                </Link>
                <button
                  onClick={() => {
                    setMobileOpen(false)
                    logout()
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4" />
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <Button variant="ghost" size="sm" className="w-full">Iniciar Sesión</Button>
                </Link>
                <Link href="/register/player" onClick={() => setMobileOpen(false)}>
                  <Button variant="primary" size="sm" className="w-full">Registrarse</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  )
}

export { Navbar }
