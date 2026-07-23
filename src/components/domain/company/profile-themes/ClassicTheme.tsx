'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Clock, MapPin, CheckCircle, Star } from 'lucide-react'
import CompanyHeader from '@/components/domain/company/CompanyHeader'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import MapViewWrapper from '@/components/domain/map/MapViewWrapper'
import SportParticles from './three/SportParticles'
import type { Company } from '@/data/companies'

interface ClassicThemeProps {
  company: Company
}

export default function ClassicTheme({ company }: ClassicThemeProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <div className="relative">
        <div className="absolute inset-0 h-64 md:h-96 overflow-hidden">
          <SportParticles className="h-full w-full" />
        </div>
        <CompanyHeader company={company} />
      </div>

      <div className={`mx-auto max-w-6xl px-4 py-12 md:px-8 transition-opacity duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}>
        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-white">Sobre nosotros</h2>
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">{company.description}</p>
        </section>

        <div className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
            <Star className="mb-2 h-6 w-6 text-amber-400" />
            <p className="text-2xl font-bold text-zinc-900 dark:text-white">{company.rating}</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{company.reviewCount} reseñas</p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
            <MapPin className="mb-2 h-6 w-6 text-emerald-500" />
            <p className="text-sm font-medium text-zinc-900 dark:text-white">{company.city}</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">{company.department}</p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
            <Clock className="mb-2 h-6 w-6 text-emerald-500" />
            <p className="text-sm font-medium text-zinc-900 dark:text-white">{company.schedule[0].open} - {company.schedule[0].close}</p>
            <p className="text-sm text-zinc-500 dark:text-zinc-400">Horario hoy</p>
          </div>
        </div>

        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-white">Servicios</h2>
          <div className="flex flex-wrap gap-2">
            {company.services.map((service) => (
              <Badge key={service} variant="success" size="md">
                <CheckCircle className="mr-1 h-3.5 w-3.5" />
                {service}
              </Badge>
            ))}
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-white">Horario</h2>
          <div className="overflow-hidden rounded-xl border border-zinc-200 dark:border-zinc-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-zinc-100 dark:bg-zinc-800">
                  <th className="px-4 py-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Día</th>
                  <th className="px-4 py-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Apertura</th>
                  <th className="px-4 py-3 text-left font-medium text-zinc-700 dark:text-zinc-300">Cierre</th>
                </tr>
              </thead>
              <tbody>
                {company.schedule.map((item) => (
                  <tr key={item.day} className="border-t border-zinc-100 dark:border-zinc-700">
                    <td className="px-4 py-3 font-medium text-zinc-900 dark:text-white">{item.day}</td>
                    <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{item.open}</td>
                    <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{item.close}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="mb-12">
          <h2 className="mb-4 text-2xl font-bold text-zinc-900 dark:text-white">Ubicación</h2>
          <p className="mb-4 flex items-center gap-2 text-zinc-600 dark:text-zinc-400">
            <MapPin className="h-5 w-5 text-emerald-600" />
            {company.address}, {company.city}, {company.department}
          </p>
          <MapViewWrapper
            center={[company.lat, company.lng]}
            zoom={15}
            markers={[{ lat: company.lat, lng: company.lng, popup: company.name }]}
            className="h-64 w-full"
          />
        </section>

        <section className="rounded-xl border border-emerald-200 bg-emerald-50 p-8 text-center dark:border-emerald-800 dark:bg-emerald-950/30">
          <h2 className="mb-2 text-2xl font-bold text-emerald-800 dark:text-emerald-300">Reserva</h2>
          <p className="mb-6 text-emerald-700 dark:text-emerald-400">Asegura tu cancha al mejor precio. Reserva ahora.</p>
          <Link href={`/company/${company.slug}/reservation`}>
            <Button size="lg">Reservar ahora</Button>
          </Link>
        </section>
      </div>
    </div>
  )
}
