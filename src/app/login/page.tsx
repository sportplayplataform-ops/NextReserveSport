'use client'

import { useState, FormEvent } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/hooks/useAuth'
import { loginSchema } from '@/utils/validation'
import { companies } from '@/data/companies'

export default function LoginPage() {
  const router = useRouter()
  const auth = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(false)
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[]>>({})
  const [isLoading, setIsLoading] = useState(false)

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setFieldErrors({})

    const result = loginSchema.safeParse({ email, password })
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
      await auth.login(email, password)
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        const user = JSON.parse(storedUser)
        if (user.role === 'company_admin' && user.companyId) {
          const company = companies.find((c) => c.id === user.companyId)
          const slug = company?.slug ?? user.companyId
          router.push(`/company/${slug}/dashboard`)
        } else if (user.role === 'player') {
          router.push('/search/companies')
        } else if (user.role === 'super_admin') {
          const firstCompany = companies[0]
          router.push(firstCompany ? `/company/${firstCompany.slug}/dashboard` : '/search/companies')
        } else {
          router.push('/search/companies')
        }
      } else {
        router.push('/search/companies')
      }
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'Credenciales inválidas. Verifica tu correo y contraseña.'
      setError(message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4">
      <div className="w-full max-w-md space-y-6 rounded-2xl border border-zinc-200 bg-white p-8 shadow-sm">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-zinc-900">Iniciar Sesión</h1>
          <p className="mt-1 text-sm text-zinc-500">
            Ingresa tus credenciales para continuar
          </p>
        </div>

        {error && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-zinc-700">
              Correo electrónico
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:opacity-50"
              placeholder="correo@ejemplo.com"
              autoComplete="email"
            />
            {fieldErrors.email?.map((msg) => (
              <p key={msg} className="mt-1 text-sm text-red-500">
                {msg}
              </p>
            ))}
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-zinc-700">
              Contraseña
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 disabled:opacity-50"
              placeholder="••••••••"
              autoComplete="current-password"
            />
            {fieldErrors.password?.map((msg) => (
              <p key={msg} className="mt-1 text-sm text-red-500">
                {msg}
              </p>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-zinc-600">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="h-4 w-4 rounded border-zinc-300 text-emerald-600 focus:ring-emerald-500"
              />
              Recordarme
            </label>
            <Link
              href="/login/forgot-password"
              className="text-sm text-emerald-600 hover:text-emerald-700 hover:underline"
            >
              ¿Olvidaste tu contraseña?
            </Link>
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
                Iniciando sesión...
              </span>
            ) : (
              'Iniciar Sesión'
            )}
          </button>
        </form>

        <div className="space-y-2 text-center text-sm">
          <p>
            ¿No tienes cuenta?{' '}
            <Link
              href="/register/player"
              className="font-medium text-emerald-600 hover:text-emerald-700 hover:underline"
            >
              Registrate
            </Link>
          </p>
          <p>
            <Link
              href="/register/company"
              className="font-medium text-emerald-600 hover:text-emerald-700 hover:underline"
            >
              Registra tu Club
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
