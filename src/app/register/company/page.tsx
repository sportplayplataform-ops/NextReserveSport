'use client'
import { useState, useMemo } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Input, Select, Textarea, Button } from '@/components/ui'
import { generateSlug } from '@/utils/helpers'
import { registerCompany } from '@/services/auth.service'
import LocationPicker from '@/components/domain/map/LocationPicker'

const DEPARTMENTS = [
  'Amazonas', 'Antioquia', 'Arauca', 'Atlántico', 'Bogotá', 'Bolívar', 'Boyacá',
  'Caldas', 'Caquetá', 'Casanare', 'Cauca', 'Cesar', 'Chocó', 'Córdoba',
  'Cundinamarca', 'Guainía', 'Guaviare', 'Huila', 'La Guajira', 'Magdalena',
  'Meta', 'Nariño', 'Norte de Santander', 'Putumayo', 'Quindío', 'Risaralda',
  'San Andrés', 'Santander', 'Sucre', 'Tolima', 'Valle del Cauca', 'Vaupés', 'Vichada',
]

const SPORT_TYPES = ['Fútbol', 'Fútbol 5', 'Tenis', 'Pádel', 'Golf', 'Baloncesto']

const HOURS = Array.from({ length: 24 }, (_, i) => {
  const h = i.toString().padStart(2, '0')
  return { value: `${h}:00`, label: `${h}:00` }
})

interface FormErrors {
  [key: string]: string
}

export default function RegisterCompanyPage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})
  const [form, setForm] = useState({
    name: '',
    slug: '',
    nit: '',
    email: '',
    phone: '',
    description: '',
    sportTypes: [] as string[],
    city: '',
    department: '',
    address: '',
    lat: 4.5709,
    lng: -74.2973,
    schedule: {
      'Lun-Vie': { open: '08:00', close: '18:00' },
      'Sáb': { open: '09:00', close: '17:00' },
      'Dom': { open: '10:00', close: '16:00' },
    },
    password: '',
    confirmPassword: '',
  })

  const handleNameChange = (value: string) => {
    setForm((prev) => ({ ...prev, name: value, slug: generateSlug(value) }))
  }

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[field]
        return next
      })
    }
  }

  const toggleSport = (sport: string) => {
    setForm((prev) => ({
      ...prev,
      sportTypes: prev.sportTypes.includes(sport)
        ? prev.sportTypes.filter((s) => s !== sport)
        : [...prev.sportTypes, sport],
    }))
  }

  const handleLocationSelect = (pos: { lat: number; lng: number; address: string }) => {
    setForm((prev) => ({ ...prev, lat: pos.lat, lng: pos.lng, address: pos.address || prev.address }))
  }

  const handleScheduleChange = (day: string, field: 'open' | 'close', value: string) => {
    setForm((prev) => ({
      ...prev,
      schedule: { ...prev.schedule, [day]: { ...prev.schedule[day as keyof typeof prev.schedule], [field]: value } },
    }))
  }

  const validate = (): boolean => {
    const errs: FormErrors = {}
    if (!form.name.trim()) errs.name = 'El nombre del club es obligatorio'
    if (!form.slug.trim()) errs.slug = 'El slug es obligatorio'
    if (!/^\d{9,10}$/.test(form.nit)) errs.nit = 'El NIT debe tener entre 9 y 10 dígitos'
    if (!form.email.trim()) errs.email = 'El correo electrónico es obligatorio'
    if (!form.phone.trim()) errs.phone = 'El teléfono es obligatorio'
    if (form.sportTypes.length === 0) errs.sportTypes = 'Selecciona al menos un deporte'
    if (!form.city.trim()) errs.city = 'La ciudad es obligatoria'
    if (!form.department) errs.department = 'Selecciona un departamento'
    if (!form.address.trim()) errs.address = 'La dirección es obligatoria'
    if (!form.password) errs.password = 'La contraseña es obligatoria'
    if (form.password.length < 6) errs.password = 'La contraseña debe tener al menos 6 caracteres'
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Las contraseñas no coinciden'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setIsLoading(true)
    try {
      await registerCompany({
        email: form.email,
        password: form.password,
        name: form.name,
        companyName: form.name,
        slug: form.slug,
        phone: form.phone,
        city: form.city,
        department: form.department,
        address: form.address,
        description: form.description,
        sportTypes: form.sportTypes,
        lat: form.lat,
        lng: form.lng,
      })
      router.push(`/company/${form.slug}/dashboard`)
    } catch {
      setErrors({ form: 'Error al registrar el club. Intenta de nuevo.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-8 text-3xl font-bold text-zinc-900 dark:text-white">
        Registro de tu Club Deportivo
      </h1>

      <form onSubmit={handleSubmit} className="space-y-10">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">Información Básica</h2>
          <Input
            label="Nombre del club"
            value={form.name}
            onChange={(e) => handleNameChange(e.target.value)}
            error={errors.name}
          />
          <Input
            label="Nombre comercial / Slug"
            value={form.slug}
            onChange={(e) => handleChange('slug', e.target.value)}
            error={errors.slug}
          />
          <Input
            label="NIT"
            value={form.nit}
            onChange={(e) => handleChange('nit', e.target.value.replace(/\D/g, '').slice(0, 10))}
            error={errors.nit}
          />
          <Input
            label="Correo electrónico"
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            error={errors.email}
          />
          <Input
            label="Teléfono"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            error={errors.phone}
          />
          <Textarea
            label="Descripción"
            rows={4}
            value={form.description}
            onChange={(e) => handleChange('description', e.target.value)}
          />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Tipo de deportes
            </label>
            <div className="grid grid-cols-3 gap-2">
              {SPORT_TYPES.map((sport) => (
                <button
                  key={sport}
                  type="button"
                  onClick={() => toggleSport(sport)}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                    form.sportTypes.includes(sport)
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                      : 'border-zinc-300 bg-white text-zinc-600 hover:bg-zinc-50 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {sport}
                </button>
              ))}
            </div>
            {errors.sportTypes && (
              <p className="mt-1.5 text-sm text-red-500">{errors.sportTypes}</p>
            )}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">Ubicación</h2>
          <Input
            label="Ciudad"
            value={form.city}
            onChange={(e) => handleChange('city', e.target.value)}
            error={errors.city}
          />
          <Select
            label="Departamento"
            options={DEPARTMENTS.map((d) => ({ value: d, label: d }))}
            placeholder="Selecciona un departamento"
            value={form.department}
            onChange={(e) => handleChange('department', e.target.value)}
            error={errors.department}
          />
          <Input
            label="Dirección"
            value={form.address}
            onChange={(e) => handleChange('address', e.target.value)}
            error={errors.address}
          />
          <div>
            <label className="mb-1.5 block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Mapa interactivo
            </label>
            <LocationPicker
              initialPosition={[form.lat, form.lng]}
              onLocationSelect={handleLocationSelect}
            />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">Horario</h2>
          {(['Lun-Vie', 'Sáb', 'Dom'] as const).map((day) => (
            <div key={day} className="flex items-center gap-4">
              <span className="w-16 text-sm font-medium text-zinc-700 dark:text-zinc-300">{day}</span>
              <div className="flex-1">
                <Select
                  options={HOURS}
                  value={form.schedule[day].open}
                  onChange={(e) => handleScheduleChange(day, 'open', e.target.value)}
                />
              </div>
              <span className="text-sm text-zinc-500">a</span>
              <div className="flex-1">
                <Select
                  options={HOURS}
                  value={form.schedule[day].close}
                  onChange={(e) => handleScheduleChange(day, 'close', e.target.value)}
                />
              </div>
            </div>
          ))}
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-zinc-800 dark:text-zinc-200">Contraseña</h2>
          <Input
            label="Contraseña"
            type="password"
            value={form.password}
            onChange={(e) => handleChange('password', e.target.value)}
            error={errors.password}
          />
          <Input
            label="Confirmar contraseña"
            type="password"
            value={form.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            error={errors.confirmPassword}
          />
        </section>

        <div id="recaptcha-container" className="flex justify-center" />

        {errors.form && (
          <p className="text-sm text-red-500 text-center">{errors.form}</p>
        )}

        <Button type="submit" size="lg" isLoading={isLoading} className="w-full">
          Registrar Club
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400">
          Inicia Sesión
        </Link>
      </p>
    </div>
  )
}
