import { useLocation } from 'wouter'
import { Users } from 'lucide-react'
import { cn, formatCurrency } from '@/shared/lib/utils'
import type { Table } from '@/shared/types'

interface TableCardProps {
  table: Table
}

const statusConfig = {
  available: {
    label: 'AVAILABLE',
    badge: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20',
    card: 'border-border hover:border-zinc-500 cursor-pointer',
    amount: 'text-muted-foreground',
  },
  occupied: {
    label: 'OCCUPIED',
    badge: 'bg-zinc-500/20 text-zinc-300 border-zinc-500/30',
    card: 'border-zinc-500/40 hover:border-zinc-400 cursor-pointer',
    amount: 'text-foreground',
  },
  paying: {
    label: 'PAYING',
    badge: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/20',
    card: 'border-yellow-500/30 hover:border-yellow-500/50 cursor-pointer',
    amount: 'text-yellow-400',
  },
}

export function TableCard({ table }: TableCardProps) {
  const [, navigate] = useLocation()
  const config = statusConfig[table.status]

  const handleClick = () => {
    if (table.status !== 'available') {
      navigate(`/tables/${table.id}`)
    } else {
      navigate(`/tables/${table.id}/open`)
    }
  }

  return (
    <div
      onClick={handleClick}
      className={cn(
        'rounded-lg border bg-card p-4 transition-all select-none',
        config.card
      )}
    >
      <div className="flex items-start justify-between mb-2">
        <span className="text-sm font-semibold text-foreground">{table.name}</span>
        <span
          className={cn(
            'text-[10px] font-medium px-1.5 py-0.5 rounded border',
            config.badge
          )}
        >
          {config.label}
        </span>
      </div>

      {table.status !== 'available' && table.guestCount > 0 && (
        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
          <Users size={11} />
          <span>{table.guestCount} guests</span>
          {table.openedAt && (
            <>
              <span>·</span>
              <span>{getElapsedMinutes(table.openedAt)}m</span>
            </>
          )}
        </div>
      )}

      <p className={cn('text-lg font-semibold', config.amount)}>
        {table.status === 'available' ? '$0.00' : formatCurrency(table.total)}
      </p>

      <p className="text-xs text-muted-foreground mt-0.5">
        {table.seats}-seat table
      </p>
    </div>
  )
}

function getElapsedMinutes(isoString: string): number {
  return Math.floor((Date.now() - new Date(isoString).getTime()) / 60000)
}
