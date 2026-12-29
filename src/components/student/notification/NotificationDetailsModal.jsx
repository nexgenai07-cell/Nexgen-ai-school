/**
 * Notification details modal view.
 */

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Bell, X, Award, ArrowRight, MessageSquare, DollarSign, BookOpen, Users, CalendarDays, Check, Circle } from "lucide-react";
import { getUserName, getSenderName } from "./utils";

// ─── Notification Details Modal

/**
 * Renders the notification details modal component.
 */
function NotificationDetailsModal({ notification, onClose, onMarkRead }) {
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

  if (!notification) return null;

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
   * Event handler for mark read.
   */
  const handleMarkRead = async () => {
    if (!notification.is_read) {
      await onMarkRead(notification.id);
    }
  };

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
              <div className={`h-10 w-10 rounded-xl ${typeConfig.color} flex items-center justify-center flex-shrink-0`}>
                <TypeIcon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold truncate">
                  {notification.title}
                </h3>
                <p className="text-sm text-white/80">
                  #{String(notification.id || '').padStart(4, '0')}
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
            <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${typeConfig.color}`}>
              <TypeIcon className="h-4 w-4" />
              {typeConfig.label}
            </span>
            {!notification.is_read && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-700">
                <Circle className="h-2 w-2 fill-current" />
                New
              </span>
            )}
          </div>

          <div>
            <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Message</p>
            <p className="text-sm text-gray-600 mt-1 bg-gray-50 rounded-xl p-3 leading-relaxed">
              {notification.message}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">Received</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">
                {formatDate(notification.created_at)}
              </p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">Status</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5 capitalize">
                {notification.is_read ? "Read" : "Unread"}
              </p>
            </div>
            {senderName && (
              <div className="bg-gray-50 rounded-xl p-3 col-span-2">
                <p className="text-xs text-gray-500">From</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">
                  {senderName}
                </p>
              </div>
            )}
            {userName && (
              <div className="bg-gray-50 rounded-xl p-3 col-span-2">
                <p className="text-xs text-gray-500">For</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">
                  {userName}
                </p>
              </div>
            )}
          </div>

          {notification.action_url && (
            <button
              onClick={() => {
                window.location.href = notification.action_url;
                onClose();
              }}
              className="w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl px-4 py-3 hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
            >
              <ArrowRight className="h-4 w-4" />
              View Details
            </button>
          )}
        </div>

        {/* Footer*/}
        <div className="flex-shrink-0 flex justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50/50">
          {!notification.is_read && (
            <button
              onClick={handleMarkRead}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-all"
            >
              <Check className="h-4 w-4" />
              Mark as Read
            </button>
          )}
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

export default NotificationDetailsModal;
