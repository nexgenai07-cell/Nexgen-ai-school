/**
 * Complaint details modal view.
 */

import { useEffect } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Clock, CheckCircle, XCircle, RefreshCw, Tag, Flag, X } from "lucide-react";
import { getSenderName, getReceiverName } from "./utils";

// ─── Complaint Details Modal

/**
 * Renders the complaint details modal component.
 */
function ComplaintDetailsModal({ complaint, onClose, onStatusUpdate }) {

  useEffect(() => {
    /**
     * Event handler for key down.
     */
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.classList.add("overflow-hidden");
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("overflow-hidden");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!complaint) return null;

  /**
   * Helper that handles format date.
   */
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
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
      pending: { color: "bg-amber-100 text-amber-700", icon: Clock, label: "Pending" },
      in_progress: { color: "bg-blue-100 text-blue-700", icon: RefreshCw, label: "In Progress" },
      resolved: { color: "bg-emerald-100 text-emerald-700", icon: CheckCircle, label: "Resolved" },
      rejected: { color: "bg-rose-100 text-rose-700", icon: XCircle, label: "Rejected" },
    };
    return map[status?.toLowerCase()] || map.pending;
  };

  const statusConfig = getStatusConfig(complaint.status);
  const StatusIcon = statusConfig.icon;
  const senderName = getSenderName(complaint);
  const receiverName = getReceiverName(complaint);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: "spring", damping: 25 }}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header*/}
        <div className="flex-shrink-0 bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0 pr-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <MessageSquare className="h-5 w-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold truncate">
                  {complaint.subject || complaint.complaint_type || "Complaint"}
                </h3>
                <p className="text-sm text-white/80">
                  #{String(complaint.id || '').padStart(4, '0')}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/20 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Content*/}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${statusConfig.color}`}>
              <StatusIcon className="h-4 w-4" />
              {statusConfig.label}
            </span>
            {complaint.priority && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-700">
                <Flag className="h-4 w-4" />
                {complaint.priority}
              </span>
            )}
            {complaint.complaint_type && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-700">
                <Tag className="h-4 w-4" />
                {complaint.complaint_type}
              </span>
            )}
          </div>

          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Description</p>
            <p className="text-sm text-gray-600 mt-1 bg-gray-50 rounded-xl p-3 leading-relaxed">
              {complaint.message || complaint.description || "No description provided."}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">Submitted</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">
                {formatDate(complaint.created_at)}
              </p>
            </div>
            {senderName && (
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">From</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">
                  {senderName}
                </p>
              </div>
            )}
            {receiverName && (
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">To</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">
                  {receiverName}
                </p>
              </div>
            )}
            {complaint.against_user && (
              <div className="bg-gray-50 rounded-xl p-3">
                <p className="text-xs text-gray-500">Against</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">
                  {typeof complaint.against_user === 'object' 
                    ? complaint.against_user.name 
                    : `User #${complaint.against_user}`}
                </p>
              </div>
            )}
          </div>

          {complaint.resolution_notes && (
            <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
              <p className="text-xs text-emerald-700 font-medium uppercase tracking-wider">Resolution Notes</p>
              <p className="text-sm text-emerald-700 mt-1">{complaint.resolution_notes}</p>
            </div>
          )}

          {complaint.admin_remarks && (
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <p className="text-xs text-blue-700 font-medium uppercase tracking-wider">Admin Remarks</p>
              <p className="text-sm text-blue-700 mt-1">{complaint.admin_remarks}</p>
            </div>
          )}
        </div>

        {/* Footer*/}
        <div className="flex-shrink-0 flex justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50/50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default ComplaintDetailsModal;
