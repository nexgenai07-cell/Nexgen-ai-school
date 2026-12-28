/**
 * Fee details modal view.
 */

import { motion } from "framer-motion";
import { Clock, CheckCircle, XCircle, AlertCircle, User, X } from "lucide-react";
import { getStudentName, getFeeTitle } from "./utils";

// ─── Fee Details Modal

/**
 * Renders the fee details modal component.
 */
const FeeDetailsModal = ({ open, fee, onClose }) => {
  if (!open || !fee) return null;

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
   * Helper that handles format date.
   */
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return "N/A";
    }
  };

  /**
   * Loads status config.
   */
  const getStatusConfig = (status) => {
    const map = {
      paid: { color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle, label: "Paid" },
      pending: { color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock, label: "Pending" },
      overdue: { color: "bg-rose-100 text-rose-700 border-rose-200", icon: AlertCircle, label: "Overdue" },
      cancelled: { color: "bg-gray-100 text-gray-700 border-gray-200", icon: XCircle, label: "Cancelled" },
    };
    return map[status?.toLowerCase()] || map.pending;
  };

  const statusConfig = getStatusConfig(fee.status);
  const StatusIcon = statusConfig.icon;
  const feeTitle = getFeeTitle(fee);
  const studentName = getStudentName(fee);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25 }}
        className="relative w-full max-w-md max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header*/}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-5 text-white rounded-t-2xl">
          <div className="flex items-start justify-between">
            <div className="min-w-0 pr-3">
              <div className="mb-1 flex flex-wrap gap-2">
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-0.5 text-xs font-medium bg-white/20 text-white border-white/30`}>
                  <StatusIcon size={12} />
                  {statusConfig.label}
                </span>
              </div>
              <h2 className="text-xl font-bold truncate">{feeTitle}</h2>
              {studentName && (
                <p className="text-sm text-white/70 flex items-center gap-1 mt-0.5">
                  <User size={14} />
                  {studentName}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              className="shrink-0 rounded-lg p-2 transition-colors hover:bg-white/20"
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content*/}
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Amount</p>
              <p className="text-lg font-bold text-gray-800">{formatCurrency(fee.amount)}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Status</p>
              <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border mt-1 ${statusConfig.color}`}>
                <StatusIcon size={12} />
                {statusConfig.label}
              </span>
            </div>
          </div>

          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Due Date</p>
            <p className="text-sm font-medium text-gray-800 mt-0.5">{formatDate(fee.due_date)}</p>
          </div>

          {fee.fee_structure?.description && (
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Description</p>
              <p className="text-sm text-gray-600 mt-0.5">{fee.fee_structure.description}</p>
            </div>
          )}

          {fee.fee_structure?.frequency && (
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Frequency</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5 capitalize">{fee.fee_structure.frequency}</p>
            </div>
          )}

          <div className="border-t border-gray-100 pt-3">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Fee ID</p>
            <p className="text-xs text-gray-400 font-mono mt-0.5">#FEE-{String(fee.id).padStart(4, '0')}</p>
          </div>
        </div>

        {/* Footer*/}
        <div className="flex justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default FeeDetailsModal;
