'use client'
import { useState } from 'react'
import Link from 'next/link'
import { AuthGuard } from '@/components/layout/AuthGuard'
import { PageHeader } from '@/components/layout/PageHeader'
import { Card, CardBody } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { useToast } from '@/components/ui/Toast'
import { players } from '@/data/players'

const mockPlayer = players[0]

const levelOptions = [
  { value: 'Principiante', label: 'Principiante' },
  { value: 'Intermedio', label: 'Intermedio' },
  { value: 'Avanzado', label: 'Avanzado' },
  { value: 'Profesional', label: 'Profesional' },
]

const sportOptions = [
  { value: 'Fútbol', label: 'Fútbol' },
  { value: 'Fútbol 5', label: 'Fútbol 5' },
  { value: 'Tenis', label: 'Tenis' },
  { value: 'Pádel', label: 'Pádel' },
  { value: 'Golf', label: 'Golf' },
  { value: 'Baloncesto', label: 'Baloncesto' },
]

export default function PlayerEditPage() {
  const toast = useToast()
  const [formData, setFormData] = useState({
    name: mockPlayer.name,
    email: mockPlayer.email,
    phone: mockPlayer.phone,
    city: mockPlayer.city,
    level: mockPlayer.level,
    favoriteSports: mockPlayer.favoriteSports.join(', '),
  })

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Perfil actualizado exitosamente')
  }

  return (
    <AuthGuard>
      <div className="min-h-screen bg-zinc-50 py-8 dark:bg-zinc-900">
        <div className="mx-auto max-w-2xl px-4">
          <PageHeader
            title="Editar Perfil"
            breadcrumbs={[
              { label: 'Mi Perfil', href: '/player/profile' },
              { label: 'Editar' },
            ]}
          />

          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <CardBody className="space-y-4">
                <Input label="Nombre" value={formData.name} onChange={handleChange('name')} />
                <Input label="Email" type="email" value={formData.email} onChange={handleChange('email')} />
                <Input label="Teléfono" value={formData.phone} onChange={handleChange('phone')} />
                <Input label="Ciudad" value={formData.city} onChange={handleChange('city')} />
                <Input label="Deportes favoritos (separados por coma)" value={formData.favoriteSports} onChange={handleChange('favoriteSports')} />
                <Select label="Nivel" options={levelOptions} value={formData.level} onChange={handleChange('level')} />
              </CardBody>
            </Card>

            <div className="flex items-center justify-end gap-4">
              <Link href="/player/profile">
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
