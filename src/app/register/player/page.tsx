'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/hooks/useAuth'
import { registerPlayerSchema } from '@/utils/validation'

const SPORTS = ['Fútbol', 'Tenis', 'Pádel', 'Golf', 'Baloncesto']
const LEVELS = ['Principiante', 'Intermedio', 'Avanzado', 'Profesional']

export default function RegisterPlayerPage() {
  const router = useRouter()
  const auth = useAuth()
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: '',
    password: '',
    confirmPassword: '',
  })
  const [favoriteSports, setFavoriteSports] = useState<string[]>([])
  const [level, setLevel] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [apiError, setApiError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.id]: e.target.value }))
  }

  function toggleSport(sport: string) {
    setFavoriteSports((prev) =>
      prev.includes(sport) ? prev.filter((s) => s !== sport) : [...prev, sport]
    )
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setApiError('')
    setFieldErrors({})

    const result = registerPlayerSchema.safeParse(form)
    if (!result.success) {
      const errors: Record<string, string[]> = {}
      for (const issue of result.error.issues) {
        const path = issue.path.join('.')
        if (!errors[path]) errors[path] = []
        errors[path].push(issue.message)
      }
      setFieldErrors(errors)
      return
    }

    setIsLoading(true)
    try {
      await auth.register(
        {
          name: form.name,
          email: form.email,
          password: form.password,
          phone: form.phone,
          city: form.city,
          favoriteSports,
          level,
        },
        'player'
      )
      router.push('/search/companies')
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : 'Error al registrar. Intenta de nuevo.'
      setApiError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg space-y-6 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-zinc-900">Registro de Jugador</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Completa tus datos para crear tu cuenta
          </p>
        </div>

        {apiError && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600" role="alert">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-zinc-700">
              Nombre completo
            </label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:opacity-50"
              placeholder="Tu nombre completo"
            />
            {fieldErrors.name?.map((msg) => (
              <p key={msg} className="mt-1 text-sm text-red-500">{msg}</p>
            ))}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-700">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:opacity-50"
              placeholder="correo@ejemplo.com"
            />
            {fieldErrors.email?.map((msg) => (
              <p key={msg} className="mt-1 text-sm text-red-500">{msg}</p>
            ))}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-zinc-700">
              Teléfono
            </label>
            <input
              id="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:opacity-50"
              placeholder="+57 300 123 4567"
            />
            {fieldErrors.phone?.map((msg) => (
              <p key={msg} className="mt-1 text-sm text-red-500">{msg}</p>
            ))}
          </div>

          <div>
            <label htmlFor="city" className="mb-1.5 block text-sm font-medium text-zinc-700">
              Ciudad
            </label>
            <input
              id="city"
              type="text"
              value={form.city}
              onChange={handleChange}
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:opacity-50"
              placeholder="Bogotá, Medellín, Cali..."
            />
            {fieldErrors.city?.map((msg) => (
              <p key={msg} className="mt-1 text-sm text-red-500">{msg}</p>
            ))}
          </div>

          <div>
            <span className="mb-1.5 block text-sm font-medium text-zinc-700">
              Deportes favoritos
            </span>
            <div className="flex flex-wrap gap-2">
              {SPORTS.map((sport) => (
                <button
                  key={sport}
                  type="button"
                  onClick={() => toggleSport(sport)}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition-colors ${
                    favoriteSports.includes(sport)
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700'
                      : 'border-zinc-300 bg-white text-zinc-600 hover:bg-zinc-50'
                  }`}
                >
                  {sport}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="level" className="mb-1.5 block text-sm font-medium text-zinc-700">
              Nivel
            </label>
            <select
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
            >
              <option value="">Selecciona tu nivel</option>
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-zinc-700">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={form.password}
              onChange={handleChange}
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:opacity-50"
              placeholder="Mínimo 6 caracteres"
            />
            {fieldErrors.password?.map((msg) => (
              <p key={msg} className="mt-1 text-sm text-red-500">{msg}</p>
            ))}
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-1.5 block text-sm font-medium text-zinc-700">
              Confirmar contraseña
            </label>
            <input
              id="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:opacity-50"
              placeholder="Repite tu contraseña"
            />
            {fieldErrors.confirmPassword?.map((msg) => (
              <p key={msg} className="mt-1 text-sm text-red-500">{msg}</p>
            ))}
          </div>

          <div className="flex items-center justify-center rounded-lg border border-dashed border-zinc-300 bg-zinc-50 px-4 py-3 text-sm text-zinc-400">
            reCAPTCHA placeholder
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="flex h-12 w-full items-center justify-center rounded-lg bg-emerald-600 text-base font-semibold text-white transition-colors hover:bg-emerald-700 disabled:opacity-50"
          >
            {isLoading ? (
              <span className="flex items-center gap-2">
                <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Creando cuenta...
              </span>
            ) : (
              'Crear Cuenta'
            )}
          </button>
        </form>

        <div className="text-center text-sm">
          <p>
            ¿Ya tienes cuenta?{' '}
            <Link
              href="/login"
              className="font-medium text-emerald-600 hover:text-emerald-700 hover:underline"
            >
              Inicia Sesión
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
