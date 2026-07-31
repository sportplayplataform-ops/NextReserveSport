'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { MapPin, Star, Phone, Mail, Clock, CheckCircle, ArrowRight } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import MapViewWrapper from '@/components/domain/map/MapViewWrapper'
import FloatingGeo from './three/FloatingGeo'
import type { Company } from '@/data/companies'

interface ModernThemeProps {
  company: Company
}

function InfoBlock({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col items-start gap-1 rounded-2xl border border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-700 dark:bg-zinc-900">
      <p className="text-xs font-medium uppercase tracking-widest text-zinc-400">{label}</p>
      <p className="mt-1 text-lg font-semibold text-zinc-900 dark:text-white">{value}</p>
    </div>
  )
}

export default function ModernTheme({ company }: ModernThemeProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950">
      <section className="relative flex min-h-[70vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          <FloatingGeo className="h-full w-full" />
        </div>
        <div className="absolute inset-0 bg-linear-to-r from-white/90 via-white/70 to-transparent dark:from-zinc-950/90 dark:via-zinc-950/70" />
        <div className={`relative z-10 mx-auto w-full max-w-6xl px-6 md:px-12 transition-all duration-1000 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="max-w-xl">
            <div className="mb-6 flex items-center gap-2">
              {company.sportTypes.map((sport) => (
                <span key={sport} className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300">
                  {sport}
                </span>
              ))}
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-zinc-900 dark:text-white md:text-7xl">
              {company.name}
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              {company.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-amber-400 text-amber-400" />
                <span className="font-semibold text-zinc-900 dark:text-white">{company.rating}</span>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">({company.reviewCount} reseñas)</span>
              </div>
              <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400">
                <MapPin className="h-5 w-5 text-emerald-500" />
                <span>{company.city}, {company.department}</span>
              </div>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href={`/company/${company.slug}/reservation`}>
                <Button size="lg">
                  Reservar ahora
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <a href={`tel:${company.phone}`} className="inline-flex items-center gap-2 rounded-xl border border-zinc-300 px-6 py-3 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-600 dark:text-zinc-300 dark:hover:bg-zinc-800">
                <Phone className="h-4 w-4" />
                {company.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className={`mx-auto  px-6 py-16 md:px-12 md:py-24 transition-all duration-700 delay-300 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <div className="mb-20 grid grid-cols-2 gap-6 md:grid-cols-4 justify-center items-center">
          <InfoBlock label="Teléfono" value={company.phone} />
          <InfoBlock label="Email" value={company.email} />
          <InfoBlock label="Dirección" value={company.address} />
          <InfoBlock label="Precio" value={`$${(company.pricePerHour / 1000).toFixed(0)}k/h`} />
        </div>

        <div className="mb-20 grid items-center gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Servicios</h2>
            <p className="mt-2 text-zinc-500 dark:text-zinc-400">Todo lo que ofrecemos para tu mejor experiencia.</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {company.services.map((service) => (
                <Badge key={service} variant="success" size="md">
                  <CheckCircle className="mr-1.5 h-4 w-4" />
                  {service}
                </Badge>
              ))}
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-zinc-200 dark:border-zinc-700">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-zinc-50 dark:bg-zinc-800/50">
                  <th className="px-5 py-4 text-left font-medium text-zinc-500">Día</th>
                  <th className="px-5 py-4 text-left font-medium text-zinc-500">Apertura</th>
                  <th className="px-5 py-4 text-left font-medium text-zinc-500">Cierre</th>
                </tr>
              </thead>
              <tbody>
                {company.schedule.map((item) => (
                  <tr key={item.day} className="border-t border-zinc-100 dark:border-zinc-800">
                    <td className="px-5 py-3.5 font-medium text-zinc-900 dark:text-white">{item.day}</td>
                    <td className="px-5 py-3.5 text-zinc-600 dark:text-zinc-400">{item.open}</td>
                    <td className="px-5 py-3.5 text-zinc-600 dark:text-zinc-400">{item.close}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mb-20">
          <h2 className="mb-8 text-3xl font-bold text-zinc-900 dark:text-white">Ubicación</h2>
          <div className="grid gap-8 md:grid-cols-5">
            <div className="md:col-span-2">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-emerald-500" />
                <div>
                  <p className="font-medium text-zinc-900 dark:text-white">{company.address}</p>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400">{company.city}, {company.department}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-2 text-sm text-zinc-500">
                <Clock className="h-4 w-4" />
                <span>Abierto hoy {company.schedule[0].open} - {company.schedule[0].close}</span>
              </div>
            </div>
            <div className="md:col-span-3">
              <MapViewWrapper
                center={[company.lat, company.lng]}
                zoom={15}
                markers={[{ lat: company.lat, lng: company.lng, popup: company.name }]}
                className="h-64 w-full rounded-2xl"
              />
            </div>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-800 p-12 text-center text-white">
          <h2 className="text-3xl font-bold">Reserva tu espacio</h2>
          <p className="mt-3 text-emerald-100">Elige el mejor horario y asegura tu cancha.</p>
          <Link href={`/company/${company.slug}/reservation`} className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-semibold text-emerald-700 transition-transform hover:scale-105">
            Reservar ahora
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
