/**
 * Salary history modal view.
 */

import { EmptyState } from "@/components/shared/ListState";
import { motion } from "framer-motion";
import { X, History, ArrowUpRight } from "lucide-react";
import { formatDateTime, formatCurrency } from "./utils";

// ─── Salary History Modal

/**
 * Renders the salary history modal component.
 */
const SalaryHistoryModal = ({ isOpen, history, onClose }) => {
  if (!isOpen || !history || history.length === 0) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-2xl bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <History className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Salary History</p>
                <h3 className="text-base sm:text-lg font-bold">All Salary Changes</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6">
          <div className="space-y-4">
            {history.map((item, index) => {
              const changedByName = item.changed_by_name || item.changed_by?.name || 'System';
              const employeeName = item.employee_name || item.employee?.name || null;
              
              return (
                <div key={item.id || index} className="bg-gray-50 rounded-xl p-4 border border-gray-100 hover:bg-gray-100 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {formatDateTime(item.created_at)}
                      </p>
                      {employeeName && (
                        <p className="text-xs text-gray-500">Employee: {employeeName}</p>
                      )}
                      <p className="text-xs text-gray-500 mt-0.5">{item.reason || 'Salary adjustment'}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-400 line-through">{formatCurrency(item.old_salary)}</span>
                        <ArrowUpRight className="w-4 h-4 text-emerald-600" />
                        <span className="text-sm font-bold text-emerald-600">{formatCurrency(item.new_salary)}</span>
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">Changed by: {changedByName}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {history.length === 0 && (
            <EmptyState title="No salary history available" />
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SalaryHistoryModal;
