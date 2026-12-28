/**
 * Utils view.
 */

import { CheckCircle, XCircle, Clock } from "lucide-react";

// ─── Helper Functions

/**
 * Helper that handles format date.
 */
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  try {
    return new Date(dateString).toLocaleDateString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "—";
  }
};

/**
 * Helper that handles format time.
 */
export const formatTime = (timeString) => {
  if (!timeString) return "—";
  try {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-PK", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return timeString;
  }
};

/**
 * Loads status badge.
 */
export const getStatusBadge = (status) => {
  const statusMap = {
    scheduled: { label: "Scheduled", color: "bg-blue-100 text-blue-700 border-blue-200", icon: Clock },
    completed: { label: "Completed", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle },
    cancelled: { label: "Cancelled", color: "bg-red-100 text-red-700 border-red-200", icon: XCircle },
    in_progress: { label: "In Progress", color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    pending: { label: "Pending", color: "bg-purple-100 text-purple-700 border-purple-200", icon: Clock },
  };
  const config = statusMap[status] || statusMap.scheduled;
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.color}`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
};

/**
 * Loads status color.
 */
export const getStatusColor = (status) => {
  const map = {
    scheduled: "border-l-blue-500",
    completed: "border-l-emerald-500",
    cancelled: "border-l-red-500",
    in_progress: "border-l-amber-500",
    pending: "border-l-purple-500",
  };
  return map[status] || "border-l-gray-500";
};

/**
 * Loads random color.
 */
export const getRandomColor = (id) => {
  const colors = [
    "bg-blue-100 text-blue-700",
    "bg-emerald-100 text-emerald-700",
    "bg-purple-100 text-purple-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
    "bg-indigo-100 text-indigo-700",
    "bg-teal-100 text-teal-700",
    "bg-pink-100 text-pink-700",
  ];
  return colors[id % colors.length] || colors[0];
};

/**
 * Loads initials.
 */
export const getInitials = (name) => {
  if (!name) return "S";
  const parts = name.split(" ");
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};
