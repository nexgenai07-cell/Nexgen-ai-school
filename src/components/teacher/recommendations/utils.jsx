/**
 * Utils view.
 */

import { AlertCircle, AlertTriangle, Info, CheckCircle, Clock, Play, Lightbulb, Users, Brain, Activity, BookOpen, BookMarked } from "lucide-react";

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

//  Get priority based on type
export const getPriorityFromType = (type) => {
  const priorityMap = {
    'study_plan': 'high',
    'activity': 'medium',
    'behavioral': 'high',
    'academic': 'high',
    'general': 'low',
  };
  return priorityMap[type] || 'medium';
};

//  Get readable type label
export const getTypeLabel = (type) => {
  const typeMap = {
    'study_plan': 'Study Plan',
    'activity': 'Activity',
    'behavioral': 'Behavioral',
    'academic': 'Academic',
    'general': 'General',
    'skill': 'Skill',
  };
  return typeMap[type] || type || 'General';
};

//  Get status with proper mapping
export const getStatus = (status) => {
  const statusMap = {
    'pending': 'pending',
    'accepted': 'in_progress',
    'in_progress': 'in_progress',
    'completed': 'completed',
    'rejected': 'rejected',
  };
  return statusMap[status] || 'pending';
};

/**
 * Loads priority badge.
 */
export const getPriorityBadge = (priority) => {
  const config = {
    high: {
      icon: <AlertCircle className="w-3 h-3" />,
      className: "bg-red-100 text-red-700 border-red-200",
      label: "High",
    },
    medium: {
      icon: <AlertTriangle className="w-3 h-3" />,
      className: "bg-amber-100 text-amber-700 border-amber-200",
      label: "Medium",
    },
    low: {
      icon: <Info className="w-3 h-3" />,
      className: "bg-blue-100 text-blue-700 border-blue-200",
      label: "Low",
    },
  };

  const info = config[priority] || config.low;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${info.className}`}>
      {info.icon}
      {info.label}
    </span>
  );
};

/**
 * Loads status badge.
 */
export const getStatusBadge = (status) => {
  const config = {
    pending: {
      icon: <Clock className="w-3 h-3" />,
      className: "bg-amber-100 text-amber-700 border-amber-200",
      label: "Pending",
    },
    in_progress: {
      icon: <Play className="w-3 h-3" />,
      className: "bg-blue-100 text-blue-700 border-blue-200",
      label: "In Progress",
    },
    accepted: {
      icon: <CheckCircle className="w-3 h-3" />,
      className: "bg-blue-100 text-blue-700 border-blue-200",
      label: "Accepted",
    },
    completed: {
      icon: <CheckCircle className="w-3 h-3" />,
      className: "bg-emerald-100 text-emerald-700 border-emerald-200",
      label: "Completed",
    },
    rejected: {
      icon: <AlertCircle className="w-3 h-3" />,
      className: "bg-red-100 text-red-700 border-red-200",
      label: "Rejected",
    },
  };

  const info = config[status] || config.pending;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${info.className}`}>
      {info.icon}
      {info.label}
    </span>
  );
};

/**
 * Loads type badge.
 */
export const getTypeBadge = (type) => {
  const config = {
    study_plan: {
      icon: <BookOpen className="w-3 h-3" />,
      className: "bg-blue-100 text-blue-700 border-blue-200",
      label: "Study Plan",
    },
    activity: {
      icon: <Activity className="w-3 h-3" />,
      className: "bg-purple-100 text-purple-700 border-purple-200",
      label: "Activity",
    },
    behavioral: {
      icon: <Users className="w-3 h-3" />,
      className: "bg-amber-100 text-amber-700 border-amber-200",
      label: "Behavioral",
    },
    academic: {
      icon: <BookMarked className="w-3 h-3" />,
      className: "bg-indigo-100 text-indigo-700 border-indigo-200",
      label: "Academic",
    },
    general: {
      icon: <Lightbulb className="w-3 h-3" />,
      className: "bg-gray-100 text-gray-700 border-gray-200",
      label: "General",
    },
    skill: {
      icon: <Brain className="w-3 h-3" />,
      className: "bg-teal-100 text-teal-700 border-teal-200",
      label: "Skill",
    },
  };

  const info = config[type] || config.general;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${info.className}`}>
      {info.icon}
      {info.label}
    </span>
  );
};

/**
 * Loads initials.
 */
export const getInitials = (name) => {
  if (!name || name === "Unknown") return "U";
  const parts = name.split(" ");
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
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
  return colors[(id || 0) % colors.length] || colors[0];
};

// ─── Animation Variants

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
};
