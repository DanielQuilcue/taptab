import Skeleton from 'react-loading-skeleton'
import 'react-loading-skeleton/dist/skeleton.css'

const skeletonBaseColor = '#1c1c24'
const skeletonHighlightColor = '#2a2a36'

export function TableGridSkeleton() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
      {Array.from({ length: 10 }).map((_, i) => (
        <div key={i} className="rounded-lg border border-border p-4 space-y-3 bg-card">
          <Skeleton
            width={50}
            height={16}
            baseColor={skeletonBaseColor}
            highlightColor={skeletonHighlightColor}
          />
          <Skeleton
            height={28}
            baseColor={skeletonBaseColor}
            highlightColor={skeletonHighlightColor}
          />
          <Skeleton
            width={80}
            height={12}
            baseColor={skeletonBaseColor}
            highlightColor={skeletonHighlightColor}
          />
        </div>
      ))}
    </div>
  )
}

export function FloorSummarySkeleton() {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="flex justify-between items-center">
          <Skeleton width={100} height={14} baseColor={skeletonBaseColor} highlightColor={skeletonHighlightColor} />
          <Skeleton width={60} height={14} baseColor={skeletonBaseColor} highlightColor={skeletonHighlightColor} />
        </div>
      ))}
    </div>
  )
}
