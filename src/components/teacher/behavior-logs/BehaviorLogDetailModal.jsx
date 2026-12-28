/**
 * Behavior log detail modal view.
 */

import { confirmDialog } from "@/utils/confirmDialog";
import { motion } from "framer-motion";
import { ShieldAlert, Edit, Trash2, X, CheckCircle, Loader2, Clock, User, Calendar, MessageSquare } from "lucide-react";
import { formatDate, formatDateTime, getTypeBadge, getSeverityBadge } from "./utils";

// ─── Behavior Log Detail Modal

/**
 * Renders the behavior log detail modal component.
 */
const BehaviorLogDetailModal = ({ isOpen, log, onClose, onEdit, onDelete, deleting }) => {
  if (!isOpen || !log) return null;

  //  Use API fields: student_name, teacher_name
  const studentName = log.student_name || log.student?.name || "Unknown";
  const teacherName = log.teacher_name || log.teacher?.name || "Not specified";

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
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <ShieldAlert className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Behavior Log Details</p>
                <h3 className="text-base sm:text-lg font-bold">{studentName}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {getTypeBadge(log.type)}
            {getSeverityBadge(log.severity)}
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <User className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Student</p>
                <p className="text-sm text-gray-800">{studentName}</p>
              </div>
            </div>

            {teacherName && (
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Teacher</p>
                  <p className="text-sm text-gray-800">{teacherName}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Date</p>
                <p className="text-sm text-gray-800">{formatDate(log.date)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MessageSquare className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Description</p>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm leading-relaxed">
                  {log.description || "No description"}
                </div>
              </div>
            </div>

            {log.action_taken && (
              <div className="flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Action Taken</p>
                  <p className="text-sm text-gray-800">{log.action_taken}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Recorded</p>
                <p className="text-sm text-gray-800">{formatDateTime(log.created_at)}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto"
          >
            Close
          </button>
          <button
            onClick={() => { onEdit(log); onClose(); }}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-colors w-full sm:w-auto"
          >
            <Edit className="w-4 h-4 inline mr-1" />
            Edit
          </button>
          <button
            onClick={async () => { if (await confirmDialog("Delete this behavior log?")) onDelete(log.id); }}
            disabled={deleting}
            className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors w-full sm:w-auto disabled:opacity-50"
          >
            {deleting ? (
              <Loader2 className="w-4 h-4 animate-spin inline mr-1" />
            ) : (
              <Trash2 className="w-4 h-4 inline mr-1" />
            )}
            Delete
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default BehaviorLogDetailModal;
