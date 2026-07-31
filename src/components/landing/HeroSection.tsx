'use client'

import { useEffect, useState } from 'react'
import ThreeScene from './ThreeScene'

export default function HeroSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative w-full h-screen overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-900 via-zinc-900 to-zinc-950" />
      <ThreeScene className="absolute inset-0 w-full h-full" />
      <div
        className={`relative z-10 flex flex-col items-center justify-center h-full px-4 text-center transition-opacity duration-1000 ${
          mounted ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white max-w-4xl leading-tight mb-6">
          Encuentra y reserva la mejor cancha deportiva
        </h1>
        <p className="text-lg md:text-xl text-zinc-300 max-w-2xl mb-10">
          Fútbol, Tenis, Pádel, Golf y más. Reserva en los mejores clubes de Latinoamérica.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mb-12">
          <a
            href="/search/companies"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-lg transition-colors"
          >
            Buscar Canchas
          </a>
          <a
            href="/register/company"
            className="inline-flex items-center justify-center px-8 py-4 rounded-xl border-2 border-white text-white font-semibold text-lg hover:bg-white/10 transition-colors"
          >
            Registra tu Club
          </a>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full max-w-2xl">
          <select
            className="flex-1 px-5 py-4 rounded-xl bg-zinc-800/80 border border-zinc-700 text-white text-base focus:outline-none focus:ring-2 focus:ring-emerald-500"
            defaultValue=""
          >
            <option value="" disabled>
              Tipo de deporte
            </option>
            <option value="futbol">Fútbol</option>
            <option value="tenis">Tenis</option>
            <option value="padel">Pádel</option>
            <option value="golf">Golf</option>
            <option value="otros">Otros</option>
          </select>
          <input
            type="text"
            placeholder="Ciudad o ubicación"
            className="flex-[2] px-5 py-4 rounded-xl bg-zinc-800/80 border border-zinc-700 text-white text-base placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
          />
          <button className="px-8 py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-base transition-colors whitespace-nowrap">
            Buscar
          </button>
        </div>
      </div>
    </section>
  )
}
