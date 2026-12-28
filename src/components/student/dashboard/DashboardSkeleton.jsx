/**
 * Dashboard skeleton view.
 */

// ─── Skeleton

/**
 * Renders the dashboard skeleton component.
 */
function DashboardSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50/50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="h-32 bg-white rounded-2xl shadow-sm border border-gray-100 animate-pulse" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-28 bg-white rounded-2xl shadow-sm border border-gray-100 animate-pulse" />
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 h-80 bg-white rounded-2xl shadow-sm border border-gray-100 animate-pulse" />
          <div className="h-80 bg-white rounded-2xl shadow-sm border border-gray-100 animate-pulse" />
        </div>
      </div>
    </div>
  );
}

export default DashboardSkeleton;
