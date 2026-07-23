'use client'

import { useEffect, useState, useCallback } from 'react'
import { driver } from 'driver.js'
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
  const STORAGE_KEY = 'onboarding-completed'

  const isTourCompleted = (): boolean => {
    if (typeof window === 'undefined') return true
    return localStorage.getItem(STORAGE_KEY) === 'true'
  }

  const startTour = useCallback((steps?: Step[]) => {
    const tourSteps = steps || defaultSteps
    const tourDriver = driver({ showProgress: true, steps: tourSteps })
    tourDriver.drive()
  }, [])

  const resetTour = useCallback(() => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(STORAGE_KEY)
    }
  }, [])

  return { startTour, isTourCompleted: isTourCompleted(), resetTour }
}

export default function OnboardingTour({ steps }: OnboardingTourProps) {
  const [showButton, setShowButton] = useState(false)
  const { startTour, isTourCompleted, resetTour } = useOnboardingTour()

  useEffect(() => {
    if (!isTourCompleted) {
      const timer = setTimeout(() => {
        startTour(steps)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [isTourCompleted, startTour, steps])

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const completed = localStorage.getItem('onboarding-completed')
      setShowButton(completed === 'true')
    }
  }, [])

  const handleRestart = () => {
    resetTour()
    startTour(steps)
    setShowButton(false)
  }

  if (!showButton) return null

  return (
    <button
      onClick={handleRestart}
      className="fixed bottom-6 right-6 z-50 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-medium shadow-lg transition-colors"
    >
      Guía rápida
    </button>
  )
}
