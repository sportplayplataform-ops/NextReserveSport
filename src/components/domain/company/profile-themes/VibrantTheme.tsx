'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { MapPin, Star, Phone, Mail, Clock, CheckCircle, Calendar, Trophy, Users, Zap } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import MapViewWrapper from '@/components/domain/map/MapViewWrapper'
import EnergyRings from './three/EnergyRings'
import type { Company } from '@/data/companies'

interface VibrantThemeProps {
  company: Company
}

function ServiceIcon({ name }: { name: string }) {
  const iconMap: Record<string, string> = {
    Estacionamiento: '🅿️',
    Cafetería: '☕',
    Vestuarios: '🚿',
    'Alquiler de equipos': '🎾',
    WiFi: '📶',
    'Iluminación nocturna': '💡',
  }

  return (
    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-2xl dark:from-emerald-900/40 dark:to-teal-900/40">
      {iconMap[name] ?? '⭐'}
    </span>
  )
}

export default function VibrantTheme({ company }: VibrantThemeProps) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => { setMounted(true) }, [])

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-900">
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-teal-800 to-zinc-900" />
        <div className="absolute inset-0 opacity-30">
          <div className="h-full w-full" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="absolute inset-0">
          <EnergyRings className="h-full w-full" />
        </div>
        <div className={`relative z-10 mx-auto max-w-5xl px-6 text-center transition-all duration-1000 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="mx-auto mb-6 flex h-28 w-28 items-center justify-center overflow-hidden rounded-3xl border-4 border-white/30 bg-white shadow-2xl">
            {company.logo ? (
              <img src={company.logo} alt={company.name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-3xl font-bold text-emerald-600">{company.name.charAt(0)}</span>
            )}
          </div>
          <div className="mb-4 flex flex-wrap justify-center gap-2">
            {company.sportTypes.map((sport) => (
              <span key={sport} className="rounded-full bg-white/20 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
                {sport}
              </span>
            ))}
          </div>
          <h1 className="text-5xl font-extrabold text-white drop-shadow-lg md:text-7xl">{company.name}</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-emerald-100/80">{company.description}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-6 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-emerald-300" />
              <span>{company.city}, {company.department}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>{company.rating} ({company.reviewCount})</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-emerald-300" />
              <span>{company.phone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-emerald-300" />
              <span>{company.email}</span>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href={`/company/${company.slug}/reservation`}>
              <Button size="lg" className="bg-white text-emerald-800 hover:bg-emerald-50">
                <Calendar className="mr-2 h-5 w-5" />
                Reservar ahora
              </Button>
            </Link>
            <a
              href={`tel:${company.phone}`}
              className="inline-flex items-center gap-2 rounded-xl border-2 border-white/40 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/10"
            >
              <Phone className="h-4 w-4" />
              Llamar
            </a>
          </div>
        </div>
      </section>

      <div className={`mx-auto max-w-6xl px-4 py-16 md:px-8 transition-all duration-700 delay-300 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
        <div className="mb-16 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-2xl border-2 border-emerald-200 bg-gradient-to-br from-white to-emerald-50 p-6 dark:border-emerald-800 dark:from-zinc-800 dark:to-emerald-950/20">
            <Trophy className="mb-3 h-8 w-8 text-emerald-500" />
            <p className="text-3xl font-extrabold text-zinc-900 dark:text-white">{company.rating}</p>
            <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Calificación</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{company.reviewCount} reseñas</p>
          </div>
          <div className="rounded-2xl border-2 border-amber-200 bg-gradient-to-br from-white to-amber-50 p-6 dark:border-amber-800 dark:from-zinc-800 dark:to-amber-950/20">
            <Zap className="mb-3 h-8 w-8 text-amber-500" />
            <p className="text-3xl font-extrabold text-zinc-900 dark:text-white">{company.sportTypes.length}</p>
            <p className="text-sm font-medium text-amber-600 dark:text-amber-400">Deportes</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">{company.sportTypes.join(', ')}</p>
          </div>
          <div className="rounded-2xl border-2 border-sky-200 bg-gradient-to-br from-white to-sky-50 p-6 dark:border-sky-800 dark:from-zinc-800 dark:to-sky-950/20">
            <Users className="mb-3 h-8 w-8 text-sky-500" />
            <p className="text-3xl font-extrabold text-zinc-900 dark:text-white">${(company.pricePerHour / 1000).toFixed(0)}k</p>
            <p className="text-sm font-medium text-sky-600 dark:text-sky-400">Precio por hora</p>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">en {company.currency}</p>
          </div>
        </div>

        <section className="mb-16">
          <h2 className="mb-8 text-3xl font-extrabold text-zinc-900 dark:text-white">
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent">Servicios</span>
          </h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {company.services.map((service) => (
              <div key={service} className="flex flex-col items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-5 text-center transition-all hover:scale-105 hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-800">
                <ServiceIcon name={service} />
                <span className="text-xs font-semibold text-zinc-700 dark:text-zinc-300">{service}</span>
              </div>
            ))}
          </div>
        </section>

        <div className="mb-16 grid gap-8 md:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
            <h3 className="mb-6 flex items-center gap-2 text-lg font-bold text-zinc-900 dark:text-white">
              <Clock className="h-5 w-5 text-emerald-500" />
              Horario
            </h3>
            <div className="space-y-1">
              {company.schedule.map((item) => (
                <div key={item.day} className="flex items-center gap-3 py-2">
                  <span className="w-24 text-sm font-medium text-zinc-700 dark:text-zinc-300">{item.day}</span>
                  <div className="flex-1">
                    <div className="h-2 rounded-full bg-zinc-100 dark:bg-zinc-700">
                      <div
                        className="h-2 rounded-full bg-gradient-to-r from-emerald-400 to-teal-400"
                        style={{
                          width: `${Math.min(100, ((parseInt(item.close) - parseInt(item.open)) / 18) * 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-zinc-400">{item.open} - {item.close}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
            <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-zinc-900 dark:text-white">
              <MapPin className="h-5 w-5 text-emerald-500" />
              Ubicación
            </h3>
            <p className="mb-3 text-sm text-zinc-600 dark:text-zinc-400">{company.address}, {company.city}</p>
            <MapViewWrapper
              center={[company.lat, company.lng]}
              zoom={15}
              markers={[{ lat: company.lat, lng: company.lng, popup: company.name }]}
              className="h-48 w-full rounded-xl"
            />
          </div>
        </div>

        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-emerald-700 to-teal-800 p-10 text-center text-white md:p-16">
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)', backgroundSize: '30px 30px' }} />
          <div className="relative z-10">
            <h2 className="text-3xl font-extrabold md:text-4xl">¡Reserva ahora!</h2>
            <p className="mt-3 text-emerald-100">No te quedes sin tu cancha. Reserva en segundos.</p>
            <Link href={`/company/${company.slug}/reservation`} className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-10 py-4 text-lg font-bold text-emerald-700 shadow-xl transition-all hover:scale-105 hover:shadow-2xl">
              <Calendar className="h-5 w-5" />
              Ir a reservar
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
