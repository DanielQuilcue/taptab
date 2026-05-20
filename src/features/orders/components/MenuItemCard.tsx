import { Plus } from 'lucide-react'
import { formatCurrency, cn } from '@/shared/lib/utils'
import type { MenuItem } from '@/shared/types'

interface MenuItemCardProps {
  item: MenuItem
  onAdd: (item: MenuItem) => void
  isPending?: boolean
}

const categoryColors: Record<string, string> = {
  cocktails: 'text-violet-400',
  spirits: 'text-amber-400',
  beer: 'text-yellow-400',
  wine: 'text-rose-400',
  soft: 'text-sky-400',
  food: 'text-emerald-400',
}

export function MenuItemCard({ item, onAdd, isPending }: MenuItemCardProps) {
  return (
    <div
      onClick={() => !isPending && onAdd(item)}
      className={cn(
        'rounded-lg border border-border bg-card p-3 cursor-pointer select-none transition-all hover:border-zinc-500 group',
        isPending && 'opacity-60 cursor-not-allowed'
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-sm font-medium text-foreground truncate">{item.name}</p>
          <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{item.description}</p>
        </div>
        <div className="w-6 h-6 rounded-md bg-secondary flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
          <Plus size={13} />
        </div>
      </div>
      <div className="flex items-center justify-between mt-2.5">
        <span className={cn('text-xs font-medium', categoryColors[item.category] ?? 'text-muted-foreground')}>
          {item.category}
        </span>
        <span className="text-sm font-semibold text-foreground">{formatCurrency(item.price)}</span>
      </div>
    </div>
  )
}
