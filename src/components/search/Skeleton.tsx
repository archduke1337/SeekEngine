/**
 * Skeleton loading placeholders — built on HeroUI's Skeleton so the shimmer
 * animation (and the global `--skeleton-animation` setting) is shared with the
 * rest of the design system instead of being a bespoke animate-pulse.
 */

import { Skeleton } from '@heroui/react'

export function SkeletonLine({
  width = '100%',
  height = 'h-4',
  className = '',
}: {
  width?: string
  height?: string
  className?: string
}) {
  return <Skeleton className={`${height} rounded-full ${className}`} style={{ width }} />
}

export function AnswerSkeleton() {
  return (
    <div className="space-y-4 py-2" aria-hidden="true">
      <div className="flex items-center gap-2 mb-4">
        <Skeleton className="h-2 w-2 rounded-full" />
        <SkeletonLine width="100px" height="h-3" />
      </div>
      <div className="space-y-3">
        <SkeletonLine width="100%" />
        <SkeletonLine width="95%" />
        <SkeletonLine width="88%" />
        <SkeletonLine width="70%" />
      </div>
    </div>
  )
}

export function ResultCardSkeleton() {
  return (
    <div className="rounded-2xl bg-foreground/[0.02] p-5" aria-hidden="true">
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-5 rounded-full" />
          <SkeletonLine width="100px" height="h-3" />
        </div>
        <SkeletonLine width="85%" height="h-5" />
        <div className="space-y-2">
          <SkeletonLine width="100%" height="h-3" />
          <SkeletonLine width="92%" height="h-3" />
        </div>
      </div>
    </div>
  )
}
