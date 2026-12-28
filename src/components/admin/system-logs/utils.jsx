/**
 * Utils view.
 */

import { CheckCircle, XCircle, AlertTriangle, Info, Bug } from "lucide-react";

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
      second: "2-digit",
    });
  } catch {
    return "—";
  }
};

/**
 * Loads level badge.
 */
export const getLevelBadge = (level) => {
  switch(level?.toLowerCase()) {
    case 'info':
    case 'success':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'warning':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    case 'error':
    case 'failed':
      return 'bg-red-50 text-red-700 border-red-200';
    case 'debug':
      return 'bg-gray-50 text-gray-700 border-gray-200';
    default:
      return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};

/**
 * Loads level icon.
 */
export const getLevelIcon = (level) => {
  switch(level?.toLowerCase()) {
    case 'info':
    case 'success':
      return <CheckCircle className="w-3.5 h-3.5" />;
    case 'warning':
      return <AlertTriangle className="w-3.5 h-3.5" />;
    case 'error':
    case 'failed':
      return <XCircle className="w-3.5 h-3.5" />;
    case 'debug':
      return <Bug className="w-3.5 h-3.5" />;
    default:
      return <Info className="w-3.5 h-3.5" />;
  }
};

/**
 * Loads level label.
 */
export const getLevelLabel = (level) => {
  if (!level) return "Unknown";
  return level.charAt(0).toUpperCase() + level.slice(1);
};
