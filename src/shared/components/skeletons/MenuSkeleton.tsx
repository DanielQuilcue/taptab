import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const base = '#1c1c24'
const highlight = '#2a2a36'

export function MenuGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {Array.from({ length: 8 }).map((_, i) => (
        <div key={i} className="rounded-lg border border-border p-3 space-y-2 bg-card">
          <Skeleton height={14} baseColor={base} highlightColor={highlight} />
          <Skeleton width={60} height={12} baseColor={base} highlightColor={highlight} />
          <Skeleton width={50} height={18} baseColor={base} highlightColor={highlight} />
        </div>
      ))}
    </div>
  )
}

export function OrderSummarySkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 4 }).map((_, i) => (
        <div key={i} className="flex justify-between items-center py-2">
          <div className="space-y-1 flex-1">
            <Skeleton height={14} baseColor={base} highlightColor={highlight} />
            <Skeleton width={50} height={12} baseColor={base} highlightColor={highlight} />
          </div>
          <Skeleton width={60} height={14} containerClassName="ml-4" baseColor={base} highlightColor={highlight} />
        </div>
      ))}
    </div>
  )
}
