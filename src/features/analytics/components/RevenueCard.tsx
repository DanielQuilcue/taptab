import { TrendingUp, TrendingDown } from 'lucide-react'
import { formatCurrency, formatPercent, cn } from '@/shared/lib/utils'
import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

interface RevenueCardProps {
  title: string
  amount: number
  change: number
  sparkData: number[]
  color?: 'default' | 'blue' | 'green'
  isLoading?: boolean
}

const base = '#1c1c24'
const highlight = '#2a2a36'

export function RevenueCard({ title, amount, change, sparkData, color = 'default', isLoading }: RevenueCardProps) {
  const isPositive = change >= 0

  const sparkColor = {
    default: '#71717a',
    blue: '#60a5fa',
    green: '#34d399',
  }[color]

  if (isLoading) {
    return (
      <div className="rounded-lg border border-border bg-card p-5">
        <Skeleton width={120} height={13} baseColor={base} highlightColor={highlight} />
        <div className="mt-2">
          <Skeleton width={150} height={32} baseColor={base} highlightColor={highlight} />
        </div>
        <div className="mt-3 flex gap-2 items-center">
          <Skeleton width={40} height={14} baseColor={base} highlightColor={highlight} />
          <Skeleton width={80} height={40} baseColor={base} highlightColor={highlight} />
        </div>
      </div>
    )
  }

  const max = Math.max(...sparkData)

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <p className="text-xs text-muted-foreground">{title}</p>
      <p className="text-2xl font-semibold text-foreground mt-1">{formatCurrency(amount)}</p>

      <div className="flex items-end gap-3 mt-3">
        <div className={cn('flex items-center gap-1 text-xs font-medium', isPositive ? 'text-emerald-400' : 'text-red-400')}>
          {isPositive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          {formatPercent(change)}
        </div>

        {/* Mini sparkline */}
        <div className="flex items-end gap-0.5 h-10">
          {sparkData.map((val, i) => (
            <div
              key={i}
              style={{
                height: `${(val / max) * 100}%`,
                backgroundColor: sparkColor,
                opacity: i === sparkData.length - 1 ? 1 : 0.4 + (i / sparkData.length) * 0.5,
              }}
              className="w-3.5 rounded-sm min-h-[4px]"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
