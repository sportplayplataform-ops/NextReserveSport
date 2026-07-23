import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Sobre NextReserveSport',
  description: 'Conoce más sobre NextReserveSport, la plataforma que conecta jugadores con clubes deportivos en Latinoamérica.',
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="mb-8 text-3xl font-bold text-zinc-900 dark:text-white">Sobre NextReserveSport</h1>
      <div className="prose prose-zinc dark:prose-invert max-w-none space-y-6 text-zinc-600 dark:text-zinc-400">
        <p className="text-lg leading-relaxed">
          Somos una plataforma que conecta a jugadores con los mejores clubes deportivos de Latinoamérica.
        </p>
        <p className="leading-relaxed">
          Nuestra misión es facilitar la reserva de canchas deportivas, permitiendo a los usuarios encontrar, comparar y
          reservar instalaciones deportivas de manera rápida y sencilla. Trabajamos con los mejores clubes para garantizar
          una experiencia de calidad tanto para jugadores como para administradores.
        </p>
        <p className="leading-relaxed">
          Creemos en el poder del deporte para unir a las personas y queremos hacer que sea más fácil que nunca
          practicar tu deporte favorito. Ya sea fútbol, tenis, pádel, baloncesto o golf, en NextReserveSport
          encontrarás el lugar perfecto para jugar.
        </p>
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-700 dark:bg-zinc-800/50">
          <p className="font-medium text-zinc-900 dark:text-white">Contáctanos: info@nextreservesport.com</p>
        </div>
      </div>
    </div>
  )
}
