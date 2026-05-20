import { useState } from 'react'
import { AppShell } from '@/shared/components/layout/AppShell'
import { TableCard } from '../components/TableCard'
import { FloorSummary } from '../components/FloorSummary'
import { TableGridSkeleton } from '@/shared/components/skeletons/TableSkeleton'
import { useZones, useTables } from '../hooks/useTables'
import { cn } from '@/shared/lib/utils'

export function TablesPage() {
  const { data: zones, isLoading: zonesLoading } = useZones()
  const [activeZoneId, setActiveZoneId] = useState<string | undefined>(undefined)
  const { data: tables, isLoading: tablesLoading } = useTables(activeZoneId)

  const isLoading = zonesLoading || tablesLoading

  return (
    <AppShell title="Floor Plan" searchPlaceholder="Search tables...">
      <div className="flex h-full">
        {/* Main content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Zone tabs */}
          <div className="border-b border-border px-6">
            <div className="flex gap-1 -mb-px overflow-x-auto py-1">
              <button
                onClick={() => setActiveZoneId(undefined)}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-t-md whitespace-nowrap transition-colors',
                  !activeZoneId
                    ? 'bg-secondary text-foreground'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                )}
              >
                All Zones
              </button>
              {zonesLoading ? (
                <div className="flex gap-1">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <div key={i} className="w-24 h-9 rounded-t-md bg-secondary/30 animate-pulse" />
                  ))}
                </div>
              ) : (
                zones?.map((zone) => (
                  <button
                    key={zone.id}
                    onClick={() => setActiveZoneId(zone.id)}
                    className={cn(
                      'px-4 py-2 text-sm font-medium rounded-t-md whitespace-nowrap transition-colors',
                      activeZoneId === zone.id
                        ? 'bg-secondary text-foreground'
                        : 'text-muted-foreground hover:text-foreground hover:bg-secondary/50'
                    )}
                  >
                    {zone.name}
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Table grid */}
          <div className="flex-1 overflow-auto p-6">
            {/* Stats bar */}
            {!isLoading && tables && (
              <div className="flex items-center gap-4 mb-5 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  Available: {tables.filter((t) => t.status === 'available').length}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-zinc-400" />
                  Occupied: {tables.filter((t) => t.status === 'occupied').length}
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-yellow-500" />
                  Paying: {tables.filter((t) => t.status === 'paying').length}
                </span>
              </div>
            )}

            {isLoading ? (
              <TableGridSkeleton />
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
                {tables?.map((table) => (
                  <TableCard key={table.id} table={table} />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Floor summary sidebar */}
        <FloorSummary tables={tables ?? []} isLoading={isLoading} />
      </div>
    </AppShell>
  )
}
