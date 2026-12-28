/**
 * Renders the skeleton component.
 */
export function Skeleton({ className = "" }) {
  return <div aria-hidden="true" className={`animate-pulse rounded-lg bg-gray-200 motion-reduce:animate-none ${className}`} />;
}

/**
 * Renders the page skeleton component.
 */
export function PageSkeleton({ label = "Loading..." }) {
  return (
    <div role="status" className="w-full space-y-6 p-4 sm:p-6">
      <span className="sr-only">{label}</span>
      <div className="space-y-2">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-72 max-w-full" />
      </div>
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-24" />
        ))}
      </div>
      <div className="space-y-3 rounded-xl border border-gray-100 bg-white p-4">
        <Skeleton className="h-10 w-full" />
        {Array.from({ length: 6 }, (_, index) => (
          <Skeleton key={index} className="h-12 w-full" />
        ))}
      </div>
    </div>
  );
}
