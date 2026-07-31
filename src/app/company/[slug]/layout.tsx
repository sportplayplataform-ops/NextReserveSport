'use client'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { Sidebar } from '@/components/layout/Sidebar'

const PANEL_PATHS = ['/dashboard', '/reservation', '/edit']

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const isPanel = PANEL_PATHS.some((p) => pathname.endsWith(p))

  if (!isPanel) {
    return <>{children}</>
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-zinc-50 dark:bg-zinc-900">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="h-screen flex-1 overflow-y-auto">{children}</div>
    </div>
  )
}
