/**
 * Fee history log view.
 */

import { Clock, User } from "lucide-react";
import { getFeeTitle, getChangedByName } from "./utils";

// ─── Fee History

/**
 * Renders the fee history log component.
 */
function FeeHistoryLog({ history, fees }) {
  /**
   * Helper that handles format date.
   */
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "N/A";
    }
  };

  /**
   * Helper that handles format currency.
   */
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  /**
   * Loads fee title for history.
   */
  const getFeeTitleForHistory = (entry) => {
    //  1. Check if entry has fee object
    if (entry.fee) {
      return getFeeTitle(entry.fee);
    }
    return "Unknown Fee";
  };

  if (!history || history.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <Clock size={18} className="text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-800">Fee Change History</h3>
          <span className="ml-auto text-xs text-gray-400">{history.length} changes</span>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {history.map((entry) => {
          const feeTitle = getFeeTitleForHistory(entry);
          const changedByName = getChangedByName(entry);
          
          return (
            <div key={entry.id} className="p-4 hover:bg-gray-50/50 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800">{feeTitle}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mt-0.5">
                    <span className="flex items-center gap-1">
                      <span className={`px-1.5 py-0.5 rounded text-xs ${
                        entry.old_status ? "bg-gray-100 text-gray-600" : "bg-gray-50 text-gray-400"
                      }`}>
                        {entry.old_status || "—"}
                      </span>
                      <span className="text-gray-300">→</span>
                      <span className={`px-1.5 py-0.5 rounded text-xs ${
                        entry.new_status === "paid" ? "bg-emerald-100 text-emerald-700" :
                        entry.new_status === "pending" ? "bg-amber-100 text-amber-700" :
                        entry.new_status === "overdue" ? "bg-rose-100 text-rose-700" :
                        "bg-gray-100 text-gray-600"
                      }`}>
                        {entry.new_status || "—"}
                      </span>
                    </span>
                    {entry.old_amount && entry.new_amount && (
                      <span className="flex items-center gap-1">
                        <span className="line-through text-gray-400">{formatCurrency(entry.old_amount)}</span>
                        <span className="text-gray-300">→</span>
                        <span className="font-medium text-gray-700">{formatCurrency(entry.new_amount)}</span>
                      </span>
                    )}
                    {changedByName && (
                      <span className="flex items-center gap-1 text-gray-400">
                        <User size={11} />
                        {changedByName}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-xs text-gray-400 flex-shrink-0">
                  {formatDate(entry.created_at)}
                </div>
              </div>
              {entry.reason && (
                <p className="text-xs text-gray-400 mt-1 italic">{entry.reason}</p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FeeHistoryLog;
