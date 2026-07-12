import { Skeleton } from "@/components/ui/skeleton"

export function PageSkeleton() {
  return (
    <div role="status" aria-label="Loading page" className="pb-8">
      <div className="mx-auto w-full max-w-7xl px-4 pt-8 xl:px-0 xl:pt-10">
        <div className="grid gap-8 border-b pb-8 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-10">
          <div className="space-y-4">
            <Skeleton className="h-3 w-32" />
            <Skeleton className="h-10 w-full max-w-2xl" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-full max-w-xl" />
              <Skeleton className="h-4 w-4/5 max-w-lg" />
            </div>
          </div>
          <div className="space-y-4 border-t pt-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
            <Skeleton className="h-3 w-24" />
            {Array.from({ length: 3 }).map((_, index) => (
              <Skeleton key={index} className="h-4 w-full" />
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-16 grid w-full max-w-7xl gap-6 px-4 lg:grid-cols-[minmax(0,1fr)_minmax(300px,400px)] xl:px-0">
        <div className="space-y-6 rounded-xl border p-6">
          <Skeleton className="h-7 w-48" />
          <Skeleton className="h-4 w-3/4" />
          <div className="grid gap-5 sm:grid-cols-2">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index} className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-12 w-full" />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4 rounded-xl border p-6 lg:sticky lg:top-24 lg:self-start">
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-28" />
            <Skeleton className="size-10" />
          </div>
          <Skeleton className="h-12 w-full rounded-t-xl" />
          <div className="grid grid-cols-2 gap-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <Skeleton key={index} className="h-28 w-full rounded-xl" />
            ))}
          </div>
          <Skeleton className="h-11 w-full" />
        </div>
      </div>
      <span className="sr-only">Loading…</span>
    </div>
  )
}
