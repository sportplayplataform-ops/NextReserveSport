import Link from 'next/link'
import { MapPin, Star } from 'lucide-react'
import { cn, getInitials } from '@/utils/helpers'
import type { Player } from '@/data/players'

interface PlayerCardProps {
  player: Player
  className?: string
}

const levelColors: Record<string, string> = {
  Principiante: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Intermedio: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
  Avanzado: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  Profesional: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
}

const PlayerCard = ({ player, className }: PlayerCardProps) => (
  <Link
    href={`/player/${player.id}`}
    className={cn(
      'group flex items-center gap-4 rounded-xl border border-zinc-200 bg-white p-4 transition-all duration-200 hover:scale-[1.02] hover:shadow-lg dark:border-zinc-700 dark:bg-zinc-800',
      className
    )}
  >
    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full">
      {player.avatar ? (
        <img src={player.avatar} alt={player.name} className="h-full w-full object-cover" />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-zinc-200 text-sm font-bold text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
          {getInitials(player.name)}
        </div>
      )}
    </div>
    <div className="min-w-0 flex-1">
      <h3 className="font-semibold text-zinc-900 dark:text-white truncate">{player.name}</h3>
      <div className="mt-0.5 flex items-center gap-1 text-xs text-zinc-500 dark:text-zinc-400">
        <MapPin className="h-3 w-3" />
        <span>{player.city}</span>
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-1.5">
        {player.favoriteSports.map((sport) => (
          <span
            key={sport}
            className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400"
          >
            {sport}
          </span>
        ))}
      </div>
    </div>
    <div className="flex shrink-0 flex-col items-end gap-2">
      <span className={cn('rounded-full px-2 py-0.5 text-xs font-medium', levelColors[player.level] ?? '')}>
        {player.level}
      </span>
      <div className="flex items-center gap-1">
        <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
        <span className="text-sm font-medium text-zinc-900 dark:text-white">{player.rating}</span>
      </div>
    </div>
  </Link>
)

export default PlayerCard
