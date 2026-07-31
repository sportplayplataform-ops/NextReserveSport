'use client'

import { useCallback } from 'react'
import { driver } from 'driver.js'
import { HelpCircle } from 'lucide-react'
import 'driver.js/dist/driver.css'

const defaultSteps = [
  {
    element: '#dashboard-welcome',
    popover: {
      title: 'Bienvenido a NextReserveSport',
      description: 'Administra tus reservas, ingresos y clubes desde un solo lugar.',
      align: 'center' as const,
    },
  },
  {
    element: '#sidebar-navigation',
    popover: {
      title: 'Navegación',
      description: 'Accede rápidamente a todas las secciones del panel.',
      side: 'right' as const,
      align: 'start' as const,
    },
  },
  {
    element: '#stats-cards',
    popover: {
      title: 'Estadísticas',
      description: 'Visualiza tus métricas clave de un vistazo.',
      side: 'bottom' as const,
      align: 'start' as const,
    },
  },
  {
    element: '#calendar-agenda',
    popover: {
      title: 'Calendario de Reservas',
      description: 'Revisa y gestiona las reservas programadas.',
      side: 'left' as const,
      align: 'start' as const,
    },
  },
  {
    element: '#revenue-chart',
    popover: {
      title: 'Gráfico de Ingresos',
      description: 'Analiza la evolución de tus ingresos en el tiempo.',
      side: 'top' as const,
      align: 'start' as const,
    },
  },
]

interface Step {
  element: string
  popover: {
    title: string
    description: string
    side?: 'top' | 'bottom' | 'left' | 'right'
    align?: 'start' | 'center' | 'end'
  }
}

interface OnboardingTourProps {
  steps?: Step[]
}

export function useOnboardingTour() {
  const startTour = useCallback((steps?: Step[]) => {
    const tourSteps = steps || defaultSteps
    const tourDriver = driver({ showProgress: true, steps: tourSteps })
    tourDriver.drive()
  }, [])

  return { startTour }
}

export default function OnboardingTour({ steps }: OnboardingTourProps) {
  const { startTour } = useOnboardingTour()

  return (
    <button
      onClick={() => startTour(steps)}
      aria-label="Ver guía del dashboard"
      title="Guía rápida"
      className="fixed top-20 right-4 z-50 flex h-11 w-11 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition-colors hover:bg-emerald-500 sm:right-6"
    >
      <HelpCircle className="h-6 w-6" />
    </button>
  )
}
