/**
 * List state view.
 */

import { AlertCircle, Inbox, RefreshCw } from "lucide-react";
import { PageSkeleton } from "@/components/shared/Skeleton";

/**
 * Renders the loading state component.
 */
export function LoadingState({ label }) {
  return <PageSkeleton label={label} />;
}

/**
 * Renders the empty state component.
 */
export function EmptyState({ icon: Icon = Inbox, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center gap-2 px-4 py-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-100">
        <Icon className="h-7 w-7 text-gray-400" />
      </span>
      <p className="text-base font-medium text-gray-600">{title}</p>
      {description && <p className="text-sm text-gray-400">{description}</p>}
      {onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}

/**
 * Renders the error state component.
 */
export function ErrorState({ title = "Could not load data", message, onRetry }) {
  return (
    <div role="alert" className="flex flex-col items-center gap-2 px-4 py-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
        <AlertCircle className="h-7 w-7 text-red-500" />
      </span>
      <p className="text-base font-medium text-gray-700">{title}</p>
      {message && <p className="text-sm text-gray-500">{message}</p>}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 inline-flex items-center gap-2 rounded-xl border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
        >
          <RefreshCw className="h-4 w-4" />
          Try again
        </button>
      )}
    </div>
  );
}
