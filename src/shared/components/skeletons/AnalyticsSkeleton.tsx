import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const base = '#1c1c24'
const highlight = '#2a2a36'

export function KPICardsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="rounded-lg border border-border p-5 bg-card space-y-3">
          <Skeleton width={120} height={13} baseColor={base} highlightColor={highlight} />
          <Skeleton width={150} height={32} baseColor={base} highlightColor={highlight} />
          <div className="flex gap-2 items-center">
            <Skeleton width={40} height={12} baseColor={base} highlightColor={highlight} />
            <Skeleton width={80} height={40} baseColor={base} highlightColor={highlight} />
          </div>
        </div>
      ))}
    </div>
  )
}

export function ChartSkeleton() {
  return (
    <div className="rounded-lg border border-border p-5 bg-card">
      <Skeleton width={180} height={18} baseColor={base} highlightColor={highlight} className="mb-4" />
      <div className="flex items-end gap-3 h-40">
        {Array.from({ length: 7 }).map((_, i) => (
          <Skeleton
            key={i}
            width={32}
            height={Math.random() * 120 + 40}
            baseColor={base}
            highlightColor={highlight}
          />
        ))}
      </div>
    </div>
  )
}
