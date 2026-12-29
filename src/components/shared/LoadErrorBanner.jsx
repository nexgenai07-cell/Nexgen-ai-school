/**
 * Load error banner view.
 */

import { useSyncExternalStore } from "react";
import { useLocation } from "react-router-dom";
import { AlertCircle, RefreshCw, X } from "lucide-react";
import { clearLoadError, getFailedPath, subscribeToLoadErrors } from "@/utils/loadErrors";

/**
 * Renders the load error banner component.
 */
function LoadErrorBanner({ onRetry }) {
  const { pathname } = useLocation();
  const failedPath = useSyncExternalStore(subscribeToLoadErrors, getFailedPath);

  if (failedPath !== pathname) return null;

  /**
   * Helper that handles retry.
   */
  const retry = () => {
    clearLoadError();
    onRetry();
  };

  return (
    <div
      role="alert"
      className="mb-4 flex flex-wrap items-center gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
    >
      <AlertCircle className="h-5 w-5 shrink-0" />
      <p className="flex-1">Some data on this page could not be loaded.</p>
      <button
        type="button"
        onClick={retry}
        className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-3 py-1.5 font-medium text-white hover:bg-red-700"
      >
        <RefreshCw className="h-4 w-4" />
        Try again
      </button>
      <button type="button" onClick={clearLoadError} aria-label="Dismiss" className="rounded-lg p-1 hover:bg-red-100">
        <X className="h-4 w-4" />
      </button>
    </div>
  );
}

export default LoadErrorBanner;
