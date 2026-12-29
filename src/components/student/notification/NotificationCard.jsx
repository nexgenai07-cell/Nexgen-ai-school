/**
 * Notification card view.
 */

import { confirmDialog } from "@/utils/confirmDialog";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bell, Eye, Calendar, ChevronDown, Award, ArrowRight, MessageSquare, DollarSign, BookOpen, Users, CalendarDays, Check, Trash2, Circle, Loader2, User, UserCircle } from "lucide-react";
import { getUserName, getSenderName } from "./utils";

// ─── Notification Card

/**
 * Renders the notification card component.
 */
function NotificationCard({ notification, onMarkRead, onViewDetails, onDelete }) {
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
      const diff = Math.floor((now - date) / (1000 * 60 * 60 * 24));
      
      if (diff === 0) return "Today";
      if (diff === 1) return "Yesterday";
      if (diff < 7) return `${diff} days ago`;
      if (diff < 30) return `${Math.floor(diff / 7)} weeks ago`;
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "N/A";
    }
  };

  /**
   * Loads type config.
   */
  const getTypeConfig = (type) => {
    const map = {
      assignment: { icon: BookOpen, color: "bg-blue-100 text-blue-700", label: "Assignment" },
      fee: { icon: DollarSign, color: "bg-emerald-100 text-emerald-700", label: "Fee" },
      attendance: { icon: Users, color: "bg-amber-100 text-amber-700", label: "Attendance" },
      event: { icon: CalendarDays, color: "bg-purple-100 text-purple-700", label: "Event" },
      grade: { icon: Award, color: "bg-rose-100 text-rose-700", label: "Grade" },
      library: { icon: BookOpen, color: "bg-indigo-100 text-indigo-700", label: "Library" },
      canteen: { icon: MessageSquare, color: "bg-orange-100 text-orange-700", label: "Canteen" },
      general: { icon: Bell, color: "bg-gray-100 text-gray-700", label: "General" },
    };
    return map[type?.toLowerCase()] || map.general;
  };

  const typeConfig = getTypeConfig(notification.type);
  const TypeIcon = typeConfig.icon;
  const senderName = getSenderName(notification);
  const userName = getUserName(notification);

  /**
   * Event handler for delete.
   */
  const handleDelete = async (e) => {
    e.stopPropagation();
    if (await confirmDialog("Are you sure you want to delete this notification?")) {
      setIsDeleting(true);
      await onDelete(notification.id);
      setIsDeleting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className={`relative bg-white rounded-2xl shadow-sm border overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-indigo-200 ${
        notification.is_read ? "border-gray-100" : "border-indigo-200 bg-gradient-to-r from-white to-indigo-50/30"
      }`}
    >
      {!notification.is_read && (
        <div className="absolute top-0 left-0 h-full w-1.5 bg-gradient-to-b from-indigo-500 to-indigo-600" />
      )}
      
      <div className="p-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
          {/* Left: Notification Info*/}
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className={`h-12 w-12 rounded-xl ${typeConfig.color} flex items-center justify-center flex-shrink-0`}>
              <TypeIcon className="h-6 w-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className={`text-base font-semibold truncate ${notification.is_read ? "text-gray-500" : "text-gray-800"}`}>
                  {notification.title}
                </h4>
                {!notification.is_read && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-indigo-100 text-indigo-700 animate-pulse">
                    <Circle className="h-2 w-2 fill-current" />
                    New
                  </span>
                )}
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${typeConfig.color}`}>
                  {typeConfig.label}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-1">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" />
                  {formatDate(notification.created_at)}
                </span>
                {senderName && (
                  <span className="flex items-center gap-1">
                    <UserCircle className="h-3.5 w-3.5" />
                    From: {senderName}
                  </span>
                )}
                {userName && (
                  <span className="flex items-center gap-1">
                    <User className="h-3.5 w-3.5" />
                    For: {userName}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Actions*/}
          <div className="flex items-center gap-2 flex-shrink-0">
            {!notification.is_read && (
              <button
                onClick={() => onMarkRead(notification.id)}
                className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-all"
                title="Mark as read"
              >
                <Check className="h-4 w-4" />
                Mark Read
              </button>
            )}
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-2 rounded-xl hover:bg-gray-100 transition-all"
            >
              <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
            </button>
            <button
              onClick={() => onViewDetails(notification)}
              className="p-2 rounded-xl hover:bg-gray-100 transition-all"
            >
              <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors" />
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
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Message</p>
                  <p className="text-sm text-gray-600 mt-1 bg-gray-50 rounded-xl p-3 leading-relaxed">
                    {notification.message}
                  </p>
                </div>
                {notification.action_url && (
                  <button
                    onClick={() => window.location.href = notification.action_url}
                    className="flex items-center gap-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-xl px-4 py-2 hover:bg-indigo-100 transition-all"
                  >
                    <ArrowRight className="h-4 w-4" />
                    View Details
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default NotificationCard;
