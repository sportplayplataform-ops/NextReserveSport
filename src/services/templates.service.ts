import apiClient from '@/lib/apiClient'

export interface TemplatePayload {
  name_template: string
  state: string
}

export async function getTemplates() {
  const { data } = await apiClient.get('/templates')
  return data
}

export async function setTemplate(name_template: string) {
  const { data } = await apiClient.post('/templates', {
    name_template,
    state: 'activo',
  })
  return data
}

export async function updateTemplate(id: number | string, payload: Partial<TemplatePayload>) {
  const { data } = await apiClient.patch(`/templates/${id}`, payload)
  return data
}
