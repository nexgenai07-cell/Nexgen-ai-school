/**
 * Complaint detail drawer view.
 */

import { motion } from "framer-motion";
import { X, FileText } from "lucide-react";
import { formatDateTime, getStatusBadge, getSeverityBadge, getTypeLabel } from "./utils";

// ─── Complaint Detail Drawer

/**
 * Renders the complaint detail drawer component.
 */
const ComplaintDetailDrawer = ({ isOpen, onClose, complaint }) => {
  if (!isOpen || !complaint) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25 }}
        className="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl overflow-y-auto"
      >
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between z-10">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <FileText className="w-5 h-5 text-indigo-600" />
            Complaint Details
          </h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Title*/}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Title</label>
            <p className="text-base font-medium text-gray-800">{complaint.title}</p>
          </div>

          {/* Type & Status*/}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Type</label>
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
                {getTypeLabel(complaint.type)}
              </span>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Status</label>
              {getStatusBadge(complaint.status)}
            </div>
          </div>

          {/* Severity & Related Child*/}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Severity</label>
              {getSeverityBadge(complaint.severity)}
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Related Child</label>
              <p className="text-sm text-gray-800">{complaint.student_name || "—"}</p>
            </div>
          </div>

          {/* Description*/}
          <div>
            <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Description</label>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-sm leading-relaxed whitespace-pre-wrap">
              {complaint.description}
            </div>
          </div>

          {/* Against User*/}
          {complaint.against_user && (
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Against</label>
              <p className="text-sm text-gray-800">{complaint.against_user}</p>
            </div>
          )}

          {/* Timestamps*/}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Submitted</label>
              <p className="text-sm text-gray-600">{formatDateTime(complaint.created_at)}</p>
            </div>
            {complaint.updated_at && (
              <div>
                <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Last Updated</label>
                <p className="text-sm text-gray-600">{formatDateTime(complaint.updated_at)}</p>
              </div>
            )}
          </div>

          {/* Resolution Notes*/}
          {complaint.resolution_notes && (
            <div>
              <label className="block text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">Resolution Notes</label>
              <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-sm leading-relaxed">
                {complaint.resolution_notes}
              </div>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-6 py-4">
          <button
            onClick={onClose}
            className="w-full px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ComplaintDetailDrawer;
