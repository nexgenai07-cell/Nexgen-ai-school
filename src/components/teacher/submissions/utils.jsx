/**
 * Utils view.
 */

import { FileCheck, CheckCircle, AlertCircle, RefreshCw, Clock } from "lucide-react";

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
 * Loads status badge.
 */
export const getStatusBadge = (status) => {
  const statusMap = {
    submitted: { label: "Submitted", color: "bg-blue-100 text-blue-700 border-blue-200", icon: FileCheck },
    graded: { label: "Graded", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle },
    pending: { label: "Pending", color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
    late: { label: "Late", color: "bg-red-100 text-red-700 border-red-200", icon: AlertCircle },
    resubmitted: { label: "Resubmitted", color: "bg-purple-100 text-purple-700 border-purple-200", icon: RefreshCw },
  };
  const config = statusMap[status] || statusMap.pending;
  const Icon = config.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.color}`}>
      <Icon className="w-3 h-3" />
      {config.label}
    </span>
  );
};

/**
 * Loads grade letter.
 */
export const getGradeLetter = (marks, totalMarks, gradeScale) => {
  if (!marks && marks !== 0) return "—";
  if (!totalMarks || totalMarks === 0) return "—";
  
  const percentage = (marks / totalMarks) * 100;
  
  if (gradeScale && gradeScale.length > 0) {
    const matching = gradeScale.find(g => 
      percentage >= g.min_percentage && percentage <= g.max_percentage
    );
    if (matching) return matching.grade;
  }
  
  // Default grading if no scale
  if (percentage >= 90) return "A+";
  if (percentage >= 80) return "A";
  if (percentage >= 70) return "B";
  if (percentage >= 60) return "C";
  if (percentage >= 50) return "D";
  return "F";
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
