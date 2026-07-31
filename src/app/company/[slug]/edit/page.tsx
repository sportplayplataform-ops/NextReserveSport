'use client'
import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { AuthGuard } from '@/components/layout/AuthGuard'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { Calendar, Clock, Eye, Sparkles, Layout, Palette } from 'lucide-react'
import type { CompanyTheme } from '@/data/companies'
import { cn } from '@/utils/helpers'

const mockCompany = {
  name: 'Canchas La 33',
  description: 'Complejo deportivo con canchas sintéticas de última generación.',
  sportTypes: 'Fútbol, Fútbol 5',
  address: 'Carrera 33 # 15-45',
  city: 'Bogotá',
  department: 'Cundinamarca',
  phone: '+57 601 555 0101',
  email: 'contacto@canchasla33.com',
  services: 'Estacionamiento, Cafetería, Vestuarios',
  openTime: '06:00',
  closeTime: '22:00',
  theme: 'classic' as CompanyTheme,
}

const themes: { value: CompanyTheme; label: string; description: string; icon: React.ReactNode; preview: string }[] = [
  {
    value: 'classic',
    label: 'Clásico',
    description: 'Diseño sobrio y profesional. Información clara en formato vertical.',
    icon: <Layout className="h-5 w-5" />,
    preview: 'Fondo neutro, header con portada, secciones apiladas.',
  },
  {
    value: 'modern',
    label: 'Moderno',
    description: 'Diseño asimétrico con mucho espacio en blanco y tipografía bold.',
    icon: <Sparkles className="h-5 w-5" />,
    preview: 'Hero de altura completa, secciones a 2 columnas, geométrico.',
  },
  {
    value: 'vibrant',
    label: 'Vibrante',
    description: 'Colores llamativos, gradientes y elementos visuales dinámicos.',
    icon: <Palette className="h-5 w-5" />,
    preview: 'Gradientes, badges coloridos, animaciones 3D energéticas.',
  },
]

const departmentOptions = [
  { value: 'Cundinamarca', label: 'Cundinamarca' },
  { value: 'Antioquia', label: 'Antioquia' },
  { value: 'Valle del Cauca', label: 'Valle del Cauca' },
  { value: 'Atlántico', label: 'Atlántico' },
  { value: 'Santander', label: 'Santander' },
]

export default function CompanyEditPage() {
  const params = useParams()
  const slug = params?.slug as string
  const toast = useToast()
  const [formData, setFormData] = useState({ ...mockCompany })

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (slug) {
      const stored = JSON.parse(localStorage.getItem('company_themes') ?? '{}')
      stored[slug] = formData.theme
      localStorage.setItem('company_themes', JSON.stringify(stored))
    }
    toast.success('Cambios guardados exitosamente')
  }

  return (
    <AuthGuard requiredRole="company_admin" expectedCompanySlug={slug}>
      <div className="py-8">
        <div className="mx-auto  px-6">      

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Información Básica</h3>
              </CardHeader>
              <CardBody className="space-y-4">
                <Input label="Nombre del Club" value={formData.name} onChange={handleChange('name')} />
                <Textarea label="Descripción" value={formData.description} onChange={handleChange('description')} rows={3} />
                <Input label="Deportes (separados por coma)" value={formData.sportTypes} onChange={handleChange('sportTypes')} />
                <Input label="Teléfono" value={formData.phone} onChange={handleChange('phone')} />
                <Input label="Email" type="email" value={formData.email} onChange={handleChange('email')} />
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Ubicación</h3>
              </CardHeader>
              <CardBody className="space-y-4">
                <Input label="Dirección" value={formData.address} onChange={handleChange('address')} leftIcon={<Clock className="h-4 w-4" />} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Ciudad" value={formData.city} onChange={handleChange('city')} />
                  <Select label="Departamento" options={departmentOptions} value={formData.department} onChange={handleChange('department')} />
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Horario</h3>
              </CardHeader>
              <CardBody>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Hora de apertura" type="time" value={formData.openTime} onChange={handleChange('openTime')} leftIcon={<Calendar className="h-4 w-4" />} />
                  <Input label="Hora de cierre" type="time" value={formData.closeTime} onChange={handleChange('closeTime')} leftIcon={<Calendar className="h-4 w-4" />} />
                </div>
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Servicios</h3>
              </CardHeader>
              <CardBody>
                <Input label="Servicios (separados por coma)" value={formData.services} onChange={handleChange('services')} />
              </CardBody>
            </Card>

            <Card>
              <CardHeader>
                <h3 className="flex items-center gap-2 text-lg font-semibold text-zinc-900 dark:text-white">
                  <Eye className="h-5 w-5 text-emerald-500" />
                  Tema de la página
                </h3>
                <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                  Elige cómo se ve tu perfil público. Puedes cambiarlo cuando quieras.
                </p>
              </CardHeader>
              <CardBody>
                <div className="grid gap-4 md:grid-cols-3">
                  {themes.map((t) => (
                    <button
                      key={t.value}
                      type="button"
                      onClick={() => setFormData((prev) => ({ ...prev, theme: t.value }))}
                      className={cn(
                        'flex flex-col items-center gap-3 rounded-xl border-2 p-5 text-center transition-all',
                        formData.theme === t.value
                          ? 'border-emerald-500 bg-emerald-50 dark:border-emerald-400 dark:bg-emerald-950/30'
                          : 'border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-700 dark:bg-zinc-800 dark:hover:border-zinc-500'
                      )}
                    >
                      <div
                        className={cn(
                          'flex h-12 w-12 items-center justify-center rounded-xl',
                          formData.theme === t.value
                            ? 'bg-emerald-500 text-white'
                            : 'bg-zinc-100 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400'
                        )}
                      >
                        {t.icon}
                      </div>
                      <div>
                        <p className="font-semibold text-zinc-900 dark:text-white">{t.label}</p>
                        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{t.description}</p>
                      </div>
                      <span className="text-[10px] text-zinc-400 dark:text-zinc-500">{t.preview}</span>
                    </button>
                  ))}
                </div>
              </CardBody>
            </Card>

            <div className="flex items-center justify-end gap-4">
              <Link href={`/company/${slug}/dashboard`}>
                <Button type="button" variant="secondary">Cancelar</Button>
              </Link>
              <Button type="submit">Guardar Cambios</Button>
            </div>
          </form>
        </div>
      </div>
    </AuthGuard>
  )
}
