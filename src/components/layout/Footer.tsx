import Link from 'next/link'
import { Globe } from 'lucide-react'

const quickLinks = [
  { label: 'Inicio', href: '/' },
  { label: 'Buscar Canchas', href: '/search' },
  { label: 'About', href: '/about' },
  { label: 'Contacto', href: '/contact' },
]

const socialLinks = [
  { icon: Globe, href: '#', label: 'Facebook' },
  { icon: Globe, href: '#', label: 'Instagram' },
  { icon: Globe, href: '#', label: 'Twitter' },
]

const Footer = () => (
  <footer className="bg-zinc-900 text-zinc-300">
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold text-white">NextReserveSport</h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            La plataforma definitiva para reservar canchas deportivas y conectar con jugadores en tu ciudad.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Enlaces Rápidos</h4>
          <ul className="space-y-2">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="text-sm transition-colors hover:text-emerald-400">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">Síguenos</h4>
          <div className="flex gap-4">
            {socialLinks.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-emerald-400"
              >
                <Icon className="h-5 w-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-zinc-800 pt-6 text-center text-sm text-zinc-500">
        &copy; {new Date().getFullYear()} NextReserveSport. Todos los derechos reservados.
      </div>
    </div>
  </footer>
)

export { Footer }
