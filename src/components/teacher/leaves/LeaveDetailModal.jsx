/**
 * Leave detail modal view.
 */

import { confirmDialog } from "@/utils/confirmDialog";
import { motion } from "framer-motion";
import { Trash2, Edit, FileText, CalendarDays, X, Users } from "lucide-react";
import { formatDate, formatDateTime, calculateDuration, getStatusBadge, getLeaveTypeLabel } from "./utils";

// ─── Leave Detail Modal

/**
 * Renders the leave detail modal component.
 */
const LeaveDetailModal = ({ isOpen, leave, onClose, onDelete, onEdit, loading }) => {
  if (!isOpen || !leave) return null;

  const status = leave.status || 'pending';
  const isPending = status === 'pending';
  
  //  Use API fields: employee_name
  const employeeName = leave.employee_name || leave.employee?.name || 'You';
  //  Calculate duration if not provided
  const duration = leave.duration || calculateDuration(leave.start_date, leave.end_date) || '—';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-lg bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Leave Details</p>
                <h3 className="text-base sm:text-lg font-bold">{getLeaveTypeLabel(leave.leave_type)}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {getStatusBadge(status)}
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border bg-gray-100 text-gray-700 border-gray-200">
              <CalendarDays className="w-3 h-3" />
              {getLeaveTypeLabel(leave.leave_type)}
            </span>
          </div>

          <div className="space-y-3">
            {/*  Show employee name if available*/}
            {employeeName && (
              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Employee</p>
                  <p className="text-sm text-gray-800">{employeeName}</p>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">Start Date</p>
                <p className="text-sm font-medium text-gray-800 mt-1">{formatDate(leave.start_date)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">End Date</p>
                <p className="text-sm font-medium text-gray-800 mt-1">{formatDate(leave.end_date)}</p>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">Duration</p>
              <p className="text-sm font-medium text-gray-800 mt-1">
                {duration} days
              </p>
            </div>

            {leave.reason && (
              <div>
                <p className="text-xs text-gray-500 mb-1">Reason</p>
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 text-sm leading-relaxed">
                  {leave.reason}
                </div>
              </div>
            )}

            {leave.notes && (
              <div>
                <p className="text-xs text-gray-500 mb-1">Notes</p>
                <div className="bg-gray-50 p-3 rounded-xl border border-gray-200 text-sm leading-relaxed">
                  {leave.notes}
                </div>
              </div>
            )}

            <div className="text-xs text-gray-400">
              <p>Created: {formatDateTime(leave.created_at)}</p>
              {leave.updated_at && <p>Updated: {formatDateTime(leave.updated_at)}</p>}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap gap-2 sm:gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto order-last sm:order-first"
          >
            Close
          </button>
          {isPending && (
            <>
              <button
                onClick={() => { onEdit(leave); onClose(); }}
                disabled={loading}
                className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
              >
                <Edit className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={async () => { if (await confirmDialog("Delete this leave request?")) onDelete(leave.id); onClose(); }}
                disabled={loading}
                className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default LeaveDetailModal;
