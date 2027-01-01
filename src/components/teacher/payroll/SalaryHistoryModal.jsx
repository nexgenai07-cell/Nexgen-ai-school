/**
 * Salary history modal.
 * Lists salary changes and shows a message when there are none.
 */

import { motion } from "framer-motion";
import { X, History, ArrowRight } from "lucide-react";
import { formatDateTime, formatCurrency } from "./utils";

const SalaryHistoryModal = ({ isOpen, history = [], onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop: click to close */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-2xl bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-5 text-white">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <History className="h-5 w-5" />
            Salary History
          </h3>
          <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Records */}
        <div className="p-6 space-y-4">
          {history.length === 0 && (
            <p className="text-sm text-center text-gray-500 py-8">No salary history available.</p>
          )}

          {history.map((item) => (
            <div key={item.id} className="flex flex-wrap items-start justify-between gap-2 bg-gray-50 rounded-xl p-4 border border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-800">
                  {formatDateTime(item.changed_at || item.created_at)}
                </p>
                <p className="text-xs text-gray-500">{item.reason || "Salary adjustment"}</p>
              </div>

              <div className="text-right">
                <div className="flex items-center justify-end gap-2">
                  {/* old_salary is empty for the first salary */}
                  {item.old_salary !== null && (
                    <>
                      <span className="text-xs text-gray-400 line-through">{formatCurrency(item.old_salary)}</span>
                      <ArrowRight className="w-4 h-4 text-gray-400" />
                    </>
                  )}
                  <span className="text-sm font-bold text-emerald-600">{formatCurrency(item.new_salary)}</span>
                </div>
                <p className="text-xs text-gray-500">Changed by: {item.changed_by_name || "System"}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default SalaryHistoryModal;