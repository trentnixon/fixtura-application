import { Skeleton } from "@/components/ui/skeleton";

/** Suspense fallback aligned to dashboard header + 70/30 card grid. */
export function DashboardLoadingSkeleton() {
  return (
    <div className="grid gap-12" role="status" aria-busy="true" aria-label="Loading dashboard">
      <div className="mt-0 grid gap-6">
        <header className="border-border border-b pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <div className="flex min-w-0 items-center gap-3 sm:gap-4">
              <Skeleton className="size-24 shrink-0 rounded-xl" aria-hidden />
              <div className="min-w-0 space-y-1">
                <Skeleton className="h-9 w-64 max-w-full sm:h-10" aria-hidden />
                <Skeleton className="h-4 w-48 max-w-full" aria-hidden />
              </div>
            </div>
            <div className="flex flex-wrap gap-2" aria-hidden>
              <Skeleton className="h-7 w-24 rounded-full" />
              <Skeleton className="h-7 w-28 rounded-full" />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[7fr_3fr] lg:items-start">
          <div className="flex min-w-0 flex-col gap-6" aria-hidden>
            <Skeleton className="h-72 w-full rounded-xl" />
            <Skeleton className="h-52 w-full rounded-xl" />
            <Skeleton className="h-40 w-full rounded-xl" />
          </div>
          <div className="flex min-w-0 flex-col gap-6" aria-hidden>
            <Skeleton className="h-56 w-full rounded-xl" />
            <Skeleton className="h-28 w-full rounded-xl" />
            <Skeleton className="h-36 w-full rounded-xl" />
          </div>
        </div>
      </div>
    </div>
  );
}
