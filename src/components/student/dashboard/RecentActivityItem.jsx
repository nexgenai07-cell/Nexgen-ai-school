/**
 * Recent activity item view.
 */

import { motion } from "framer-motion";
import { CalendarDays, FileText, Bell } from "lucide-react";

// ─── Recent Activity Item

/**
 * Renders the recent activity item component.
 */
function RecentActivityItem({ item, index }) {
  const isAssignment = item.title !== undefined && item.due_date !== undefined;
  const isNotification = item.title !== undefined && item.message !== undefined;
  const isParticipation = item.event !== undefined;
  
  let Icon = Bell;
  let title = "Activity";
  let time = "";
  let status = "pending";
  let statusLabel = "Pending";
  
  if (isAssignment) {
    Icon = FileText;
    title = item.title || "Assignment";
    time = item.due_date ? new Date(item.due_date).toLocaleDateString() : "";
    status = item.status || "pending";
    statusLabel = status === 'submitted' || status === 'graded' ? 'Completed' : 'Pending';
  } else if (isNotification) {
    Icon = Bell;
    title = item.title || "Notification";
    time = item.created_at ? new Date(item.created_at).toLocaleDateString() : "";
    status = item.is_read ? 'read' : 'unread';
    statusLabel = item.is_read ? 'Read' : 'Unread';
  } else if (isParticipation) {
    Icon = CalendarDays;
    title = item.event?.name || "Event";
    time = item.event?.event_date ? new Date(item.event.event_date).toLocaleDateString() : "";
    status = 'completed';
    statusLabel = 'Attended';
  }
  
  const isPending = status === 'pending' || status === 'active' || status === 'unread';
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: Math.min(index * 0.05, 0.3) }}
      className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
    >
      <div className={`p-2 rounded-lg ${isPending ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
        <Icon className="h-4 w-4" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-gray-700 truncate">{title}</p>
        <p className="text-xs text-gray-400">{time || 'Just now'}</p>
      </div>
      <span 
        className={`text-xs px-2.5 py-0.5 rounded-full ${
          isPending ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
        }`}
      >
        {statusLabel}
      </span>
    </motion.div>
  );
}

export default RecentActivityItem;
