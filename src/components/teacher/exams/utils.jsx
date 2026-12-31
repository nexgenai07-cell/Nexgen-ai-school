/**
 * Utils view.
 */

import { CheckCircle, AlertCircle, Clock, Calendar, Award } from "lucide-react";

// ─── Helper Functions

/**
 * Helper that handles extract array.
 */
export const extractArray = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (payload.results && Array.isArray(payload.results)) return payload.results;
  if (payload.data && Array.isArray(payload.data)) return payload.data;
  return [];
};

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
 * Loads exam status.
 */
// export const getExamStatus = (exam) => {
//   return exam.status || 
//          exam.exam_status || 
//          exam.state || 
//          exam.exam_state ||
//          'draft';
// };
export const getExamStatus = (exam) => {
  const today = new Date().toLocaleDateString("en-CA");
  if (!exam.date || exam.date > today) return "scheduled";
  return exam.date === today ? "ongoing" : "completed";
};
/**
 * Loads status badge.
 */
export const getStatusBadge = (status) => {
  const statusMap = {
    active: { label: "Active", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle },
    draft: { label: "Draft", color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    completed: { label: "Completed", color: "bg-blue-100 text-blue-700 border-blue-200", icon: Award },
    scheduled: { label: "Scheduled", color: "bg-purple-100 text-purple-700 border-purple-200", icon: Calendar },
    cancelled: { label: "Cancelled", color: "bg-red-100 text-red-700 border-red-200", icon: AlertCircle },
    published: { label: "Published", color: "bg-green-100 text-green-700 border-green-200", icon: CheckCircle },
    ongoing: { label: "Ongoing", color: "bg-indigo-100 text-indigo-700 border-indigo-200", icon: Clock },
  };
  const config = statusMap[status] || statusMap.draft;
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
    active: "border-l-emerald-500",
    draft: "border-l-amber-500",
    completed: "border-l-blue-500",
    scheduled: "border-l-purple-500",
    cancelled: "border-l-red-500",
    published: "border-l-green-500",
    ongoing: "border-l-indigo-500",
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
