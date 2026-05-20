import { UserPlus, CalendarCheck } from 'lucide-react'
import { formatCurrency } from '@/shared/lib/utils'
import { FloorSummarySkeleton } from '@/shared/components/skeletons/TableSkeleton'
import type { Table } from '@/shared/types'

interface FloorSummaryProps {
  tables: Table[]
  isLoading: boolean
}

export function FloorSummary({ tables, isLoading }: FloorSummaryProps) {
  const activeTables = tables.filter((t) => t.status !== 'available').length
  const totalTables = tables.length
  const guestCount = tables.reduce((sum, t) => sum + (t.guestCount ?? 0), 0)
  const currentSales = tables.reduce((sum, t) => sum + t.total, 0)

  return (
    <div className="w-60 shrink-0 border-l border-border bg-card p-5 flex flex-col gap-5">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-semibold text-foreground">Floor Summary</h3>
        </div>

        {isLoading ? (
          <FloorSummarySkeleton />
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Active Tables</span>
              <span className="text-sm font-medium text-foreground">
                {activeTables} / {totalTables}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground">Guest Count</span>
              <span className="text-sm font-medium text-foreground">{guestCount}</span>
            </div>
            <div className="flex items-center justify-between border-t border-border pt-3">
              <span className="text-xs text-muted-foreground">Current Sales</span>
              <span className="text-sm font-semibold text-foreground">{formatCurrency(currentSales)}</span>
            </div>
          </div>
        )}
      </div>

      <div className="space-y-2 mt-auto">
        <button className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-md py-2 text-sm font-medium hover:bg-primary/90 transition-colors">
          <UserPlus size={15} />
          New Walk-In
        </button>
        <button className="w-full flex items-center justify-center gap-2 border border-border rounded-md py-2 text-sm text-muted-foreground hover:text-foreground hover:border-ring transition-colors">
          <CalendarCheck size={15} />
          Reservations
        </button>
      </div>
    </div>
  )
}
