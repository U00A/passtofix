export function ProblemsSkeleton() {
  return (
    <div className="flex flex-col gap-4">
      {[...Array(5)].map((_, i) => (
        <div key={i} className="rounded-xl border border-white/5 bg-neutral-900/50 p-6 animate-pulse">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-white/5" />
            <div className="flex-1 space-y-3">
              <div className="h-6 w-3/4 bg-white/5 rounded" />
              <div className="h-4 w-full bg-white/5 rounded" />
              <div className="h-4 w-1/2 bg-white/5 rounded" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export function MarketplaceSkeleton() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-6">
      {[...Array(12)].map((_, i) => (
        <div key={i} className="group relative bg-card border border-border rounded-xl overflow-hidden animate-pulse">
          <div className="aspect-square bg-muted/50" />
          <div className="p-4 space-y-3">
            <div className="h-5 w-3/4 bg-muted/50 rounded" />
            <div className="h-4 w-1/2 bg-muted/50 rounded" />
            <div className="flex justify-between items-center pt-2">
              <div className="h-5 w-20 bg-muted/50 rounded" />
              <div className="h-8 w-8 rounded-full bg-muted/50" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
