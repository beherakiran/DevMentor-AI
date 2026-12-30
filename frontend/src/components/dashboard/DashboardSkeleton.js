import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";

export default function DashboardSkeleton() {
  return (
    <div className="flex flex-1 bg-slate-50 font-sans">
      <p role="status" className="sr-only">
        Loading your workspace...
      </p>

      <div className="hidden h-dvh w-60 shrink-0 space-y-3 border-r border-slate-200 bg-white p-6 lg:block">
        <Skeleton className="mb-8 h-6 w-32" />
        {[1, 2, 3, 4, 5, 6, 7].map((row) => (
          <Skeleton key={row} className="h-8" />
        ))}
      </div>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-5 w-28" />
          <Skeleton className="size-9" />
        </div>
        <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
          <div className="space-y-3">
            <Skeleton className="h-8 w-64 max-w-full" />
            <Skeleton className="h-4 w-48" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[1, 2, 3, 4].map((card) => (
              <Card key={card} className="space-y-4 p-5">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-8 w-16" />
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
