/**
 * Loading state view.
 */

import { Loader2 } from "lucide-react";

// ─── Loading State

/**
 * Renders the loading state component.
 */
function LoadingState() {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
      <div className="flex flex-col items-center justify-center py-12">
        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
        <p className="mt-4 text-sm text-gray-500">Loading profile...</p>
      </div>
    </div>
  );
}

export default LoadingState;
