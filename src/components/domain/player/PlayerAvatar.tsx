import { cn, getInitials } from '@/utils/helpers'
import type { Player } from '@/data/players'

interface PlayerAvatarProps {
  player: Player
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeMap = {
  sm: { container: 'h-10 w-10', text: 'text-xs', badge: 'h-3.5 w-3.5 text-[8px]', dot: 'h-2.5 w-2.5' },
  md: { container: 'h-14 w-14', text: 'text-sm', badge: 'h-5 w-5 text-[10px]', dot: 'h-3 w-3' },
  lg: { container: 'h-20 w-20', text: 'text-lg', badge: 'h-6 w-6 text-xs', dot: 'h-3.5 w-3.5' },
}

const levelBadgeColors: Record<string, string> = {
  Principiante: 'bg-green-500',
  Intermedio: 'bg-amber-500',
  Avanzado: 'bg-orange-500',
  Profesional: 'bg-red-500',
}

const PlayerAvatar = ({ player, size = 'md', className }: PlayerAvatarProps) => {
  const s = sizeMap[size]
  return (
    <div className={cn('relative inline-block', className)}>
      <div className={cn('overflow-hidden rounded-full bg-zinc-200 dark:bg-zinc-700', s.container)}>
        {player.avatar ? (
          <img src={player.avatar} alt={player.name} className="h-full w-full object-cover" />
        ) : (
          <div className={cn('flex h-full w-full items-center justify-center font-bold text-zinc-600 dark:text-zinc-300', s.text)}>
            {getInitials(player.name)}
          </div>
        )}
      </div>
      <span
        className={cn(
          'absolute -bottom-0.5 -right-0.5 flex items-center justify-center rounded-full border-2 border-white text-white font-bold',
          levelBadgeColors[player.level] ?? 'bg-zinc-500',
          s.badge
        )}
      >
        {player.level.charAt(0)}
      </span>
      <span
        className={cn(
          'absolute -left-0.5 top-1 rounded-full border-2 border-white',
          s.dot,
          player.isActive ? 'bg-emerald-500' : 'bg-zinc-400'
        )}
      />
    </div>
  )
}

export default PlayerAvatar
