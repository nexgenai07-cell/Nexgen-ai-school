/**
 * Complaint card view.
 */

import { confirmDialog } from "@/utils/confirmDialog";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, ChevronDown, Calendar, Clock, CheckCircle, XCircle, RefreshCw, Eye, Tag, Flag, Loader2, Mail, Trash2, UserCircle, MailOpen } from "lucide-react";
import { getSenderName, getReceiverName } from "./utils";

// ─── Complaint Card

/**
 * Renders the complaint card component.
 */
function ComplaintCard({ complaint, onViewDetails, onDelete, onStatusUpdate }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  /**
   * Helper that handles format date.
   */
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diff = Math.floor((now - date) / (1000 * 60));
      
      if (diff < 1) return "Just now";
      if (diff < 60) return `${diff} minutes ago`;
      if (diff < 1440) return `${Math.floor(diff / 60)} hours ago`;
      return date.toLocaleDateString("en-US", {
        month: "short",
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

  /**
   * Loads priority color.
   */
  const getPriorityColor = (priority) => {
    const map = {
      low: "bg-gray-100 text-gray-700",
      medium: "bg-amber-100 text-amber-700",
      high: "bg-rose-100 text-rose-700",
      urgent: "bg-red-100 text-red-700",
    };
    return map[priority?.toLowerCase()] || map.low;
  };

  const senderName = getSenderName(complaint);
  const receiverName = getReceiverName(complaint);

  /**
   * Event handler for delete.
   */
  const handleDelete = async (e) => {
    e.stopPropagation();
    if (await confirmDialog("Are you sure you want to delete this complaint?")) {
      setIsDeleting(true);
      await onDelete(complaint.id);
      setIsDeleting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-indigo-200"
    >
      <div className="p-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
          {/* Left: Complaint Info*/}
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100/30 flex items-center justify-center flex-shrink-0">
              <MessageSquare className="h-6 w-6 text-indigo-600" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-base font-semibold text-gray-800 truncate">
                  {complaint.subject || complaint.complaint_type || "Complaint"}
                </h4>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}>
                  <StatusIcon className="h-3 w-3" />
                  {statusConfig.label}
                </span>
                {complaint.priority && (
                  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${getPriorityColor(complaint.priority)}`}>
                    <Flag className="h-3 w-3" />
                    {complaint.priority}
                  </span>
                )}
                {complaint.is_read ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                    <MailOpen className="h-3 w-3" />
                    Read
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-700">
                    <Mail className="h-3 w-3" />
                    Unread
                  </span>
                )}
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatDate(complaint.created_at)}
                </span>
                {senderName && (
                  <span className="flex items-center gap-1">
                    <UserCircle className="h-3.5 w-3.5" />
                    From: {senderName}
                  </span>
                )}
                {receiverName && (
                  <span className="flex items-center gap-1">
                    <UserCircle className="h-3.5 w-3.5" />
                    To: {receiverName}
                  </span>
                )}
                {complaint.category && (
                  <span className="flex items-center gap-1">
                    <Tag className="h-3.5 w-3.5" />
                    {complaint.category}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Actions*/}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-all"
            >
              {isExpanded ? "Less" : "More"}
              <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
            </button>
            <button
              onClick={() => onViewDetails(complaint)}
              className="p-2 rounded-xl hover:bg-gray-100 transition-all"
              title="View Details"
            >
              <Eye className="h-4 w-4 text-gray-500 hover:text-gray-700 transition-colors" />
            </button>
            <button
              onClick={handleDelete}
              disabled={isDeleting}
              className="p-2 rounded-xl hover:bg-rose-50 transition-all"
              title="Delete"
            >
              {isDeleting ? (
                <Loader2 className="h-4 w-4 animate-spin text-rose-500" />
              ) : (
                <Trash2 className="h-4 w-4 text-gray-400 hover:text-rose-500 transition-colors" />
              )}
            </button>
          </div>
        </div>

        {/* Expanded Details*/}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-gray-100 space-y-3">
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Description</p>
                  <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                    {complaint.message || complaint.description || "No description provided."}
                  </p>
                </div>
                {complaint.resolution_notes && (
                  <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                    <p className="text-xs text-emerald-700 font-medium uppercase tracking-wider">Resolution Notes</p>
                    <p className="text-sm text-emerald-700 mt-1">{complaint.resolution_notes}</p>
                  </div>
                )}
                {complaint.admin_remarks && (
                  <div className="bg-blue-50 rounded-xl p-3 border border-blue-100">
                    <p className="text-xs text-blue-700 font-medium uppercase tracking-wider">Admin Remarks</p>
                    <p className="text-sm text-blue-700 mt-1">{complaint.admin_remarks}</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default ComplaintCard;
