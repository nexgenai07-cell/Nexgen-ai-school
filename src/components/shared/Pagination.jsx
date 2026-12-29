/**
 * Pagination view.
 */

import { ChevronLeft, ChevronRight } from "lucide-react";

const buttonClass =
  "inline-flex items-center gap-1 rounded-lg border border-gray-200 bg-white px-3 py-1.5 font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50";

/**
 * Renders the pagination component.
 */
function Pagination({ page, totalPages, pageSize, total, setPage }) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="flex flex-col items-center justify-between gap-3 px-4 py-3 text-sm sm:flex-row">
      <p className="text-gray-500">
        Showing {(page - 1) * pageSize + 1} to {Math.min(page * pageSize, total)} of {total}
      </p>
      <div className="flex items-center gap-3">
        <button type="button" className={buttonClass} disabled={page === 1} onClick={() => setPage(page - 1)}>
          <ChevronLeft className="h-4 w-4" />
          Previous
        </button>
        <span className="text-gray-600">
          {page} / {totalPages}
        </span>
        <button type="button" className={buttonClass} disabled={page === totalPages} onClick={() => setPage(page + 1)}>
          Next
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}

export default Pagination;
