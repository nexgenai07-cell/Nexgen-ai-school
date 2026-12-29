/**
 * Utils view.
 */

import { ThumbsUp, ThumbsDown, AlertCircle, AlertTriangle, Info } from "lucide-react";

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
 * Helper that handles format date time.
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return "—";
  try {
    return new Date(dateString).toLocaleString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
};

/**
 * Loads type badge.
 */
export const getTypeBadge = (type) => {
  if (type === "positive") {
    return (
      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border bg-emerald-100 text-emerald-700 border-emerald-200">
        <ThumbsUp className="w-3 h-3" />
        Positive
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border bg-red-100 text-red-700 border-red-200">
      <ThumbsDown className="w-3 h-3" />
      Negative
    </span>
  );
};

/**
 * Loads severity badge.
 */
export const getSeverityBadge = (severity) => {
  const config = {
    low: { color: "bg-green-50 text-green-700 border-green-200", label: "Low", icon: Info },
    medium: { color: "bg-amber-50 text-amber-700 border-amber-200", label: "Medium", icon: AlertTriangle },
    high: { color: "bg-red-50 text-red-700 border-red-200", label: "High", icon: AlertCircle },
  };
  const info = config[severity] || config.medium;
  const Icon = info.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${info.color}`}>
      <Icon className="w-3 h-3" />
      {info.label}
    </span>
  );
};

/**
 * Loads severity color.
 */
export const getSeverityColor = (severity) => {
  const map = {
    low: "border-l-green-500",
    medium: "border-l-amber-500",
    high: "border-l-red-500",
  };
  return map[severity] || "border-l-gray-500";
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
