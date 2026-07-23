'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/utils/helpers'
import { LayoutDashboard, Calendar, MapPin, Wrench, Users, BarChart3, Settings, X } from 'lucide-react'
import { Avatar } from '@/components/ui/Avatar'
import { useAuth } from '@/lib/hooks/useAuth'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Reservas', href: '/dashboard/reservations', icon: Calendar },
  { label: 'Canchas', href: '/dashboard/courts', icon: MapPin },
  { label: 'Servicios', href: '/dashboard/services', icon: Wrench },
  { label: 'Miembros', href: '/dashboard/members', icon: Users },
  { label: 'Reportes', href: '/dashboard/reports', icon: BarChart3 },
  { label: 'Editar Perfil', href: '/dashboard/profile', icon: Settings },
]

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const pathname = usePathname()
  const { user } = useAuth()

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-5">
        <Link href="/dashboard" className="text-lg font-bold text-emerald-700">
          Panel
        </Link>
        <button
          onClick={onClose}
          className="rounded-lg p-1 text-zinc-500 transition-colors hover:bg-zinc-100 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900'
              )}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {label}
            </Link>
          )
        })}
      </nav>

      {user && (
        <div className="border-t border-zinc-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <Avatar name={user.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-zinc-900">{user.name}</p>
              <p className="truncate text-xs text-zinc-500">{user.email}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-zinc-200 bg-white lg:block">
        {sidebarContent}
      </aside>

      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <aside className="fixed left-0 top-0 z-50 h-full w-64 border-r border-zinc-200 bg-white shadow-xl animate-in slide-in-from-left">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  )
}

export { Sidebar }
