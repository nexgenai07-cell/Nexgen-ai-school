/**
 * Attendance card view.
 */

import { motion } from "framer-motion";
import { Calendar, Clock, CheckCircle, XCircle, CircleCheck, CircleAlert } from "lucide-react";

// ─── Attendance Card

/**
 * Renders the attendance card component.
 */
function AttendanceCard({ attendance, index }) {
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
   * Loads status config.
   */
  const getStatusConfig = (boarded, dropped) => {
    if (boarded && dropped) {
      return { 
        label: "Complete", 
        color: "bg-emerald-100 text-emerald-700", 
        icon: CheckCircle,
        border: "border-emerald-200",
      };
    } else if (boarded) {
      return { 
        label: "Boarded", 
        color: "bg-blue-100 text-blue-700", 
        icon: CircleCheck,
        border: "border-blue-200",
      };
    } else if (dropped) {
      return { 
        label: "Dropped", 
        color: "bg-amber-100 text-amber-700", 
        icon: CircleAlert,
        border: "border-amber-200",
      };
    } else {
      return { 
        label: "Missed", 
        color: "bg-rose-100 text-rose-700", 
        icon: XCircle,
        border: "border-rose-200",
      };
    }
  };

  const status = getStatusConfig(attendance.boarded, attendance.dropped);
  const StatusIcon = status.icon;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: Math.min(index * 0.05, 0.2) }}
      whileHover={{ y: -2 }}
      className={`bg-white rounded-xl border ${status.border} p-4 transition-all duration-300 hover:shadow-md`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="h-10 w-10 rounded-xl bg-gray-50 flex items-center justify-center flex-shrink-0">
            <Calendar className="h-5 w-5 text-gray-500" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-800">
              {formatDate(attendance.date)}
            </p>
            <div className="flex items-center gap-3 text-xs text-gray-500 mt-0.5">
              {attendance.boarding_time && (
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {attendance.boarding_time}
                </span>
              )}
              {attendance.dropped_time && (
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {attendance.dropped_time}
                </span>
              )}
            </div>
          </div>
        </div>
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
          <StatusIcon className="h-3.5 w-3.5" />
          {status.label}
        </span>
      </div>
    </motion.div>
  );
}

export default AttendanceCard;
