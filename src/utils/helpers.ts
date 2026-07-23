import { format, parseISO } from 'date-fns';
import { es } from 'date-fns/locale';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function formatCurrency(amount: number, currency: string): string {
  if (currency === 'COP') {
    return `$ ${amount.toLocaleString('es-CO')}`;
  }
  return `${currency} ${amount.toLocaleString()}`;
}

export function formatDate(date: string, formatStr: string = 'PPP'): string {
  return format(parseISO(date), formatStr, { locale: es });
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .filter((word) => word.length > 0)
    .map((word) => word[0].toUpperCase())
    .slice(0, 2)
    .join('');
}

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function getSportIcon(sport: string): string {
  const icons: Record<string, string> = {
    'Fútbol': 'FootBall',
    'Fútbol 5': 'FootBall',
    'Tenis': 'Tennis',
    'Pádel': 'Tennis',
    'Golf': 'Golf',
    'Baloncesto': 'Basketball',
  };
  return icons[sport] ?? 'CircleDot';
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    active: 'text-green-600 bg-green-100',
    inactive: 'text-red-600 bg-red-100',
    pending: 'text-yellow-600 bg-yellow-100',
    confirmed: 'text-blue-600 bg-blue-100',
    cancelled: 'text-gray-600 bg-gray-100',
    completed: 'text-emerald-600 bg-emerald-100',
  };
  return colors[status.toLowerCase()] ?? 'text-gray-600 bg-gray-100';
}
