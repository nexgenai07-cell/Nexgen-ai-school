/**
 * Utils view.
 */

import { Eye, AlertCircle, CheckCircle, Clock, Send } from "lucide-react";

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
  switch(status?.toLowerCase()) {
    case 'sent':
      return 'bg-emerald-50 text-emerald-700 border-emerald-200';
    case 'delivered':
      return 'bg-blue-50 text-blue-700 border-blue-200';
    case 'read':
      return 'bg-purple-50 text-purple-700 border-purple-200';
    case 'failed':
      return 'bg-red-50 text-red-700 border-red-200';
    case 'pending':
      return 'bg-amber-50 text-amber-700 border-amber-200';
    default:
      return 'bg-gray-50 text-gray-700 border-gray-200';
  }
};

/**
 * Loads status icon.
 */
export const getStatusIcon = (status) => {
  switch(status?.toLowerCase()) {
    case 'sent':
      return <Send className="w-3.5 h-3.5" />;
    case 'delivered':
      return <CheckCircle className="w-3.5 h-3.5" />;
    case 'read':
      return <Eye className="w-3.5 h-3.5" />;
    case 'failed':
      return <AlertCircle className="w-3.5 h-3.5" />;
    case 'pending':
      return <Clock className="w-3.5 h-3.5" />;
    default:
      return null;
  }
};

/**
 * Loads status label.
 */
export const getStatusLabel = (status) => {
  if (!status) return "Unknown";
  return status.charAt(0).toUpperCase() + status.slice(1);
};

/**
 * Loads initials.
 */
export const getInitials = (name) => {
  if (!name) return "U";
  return name.charAt(0).toUpperCase();
};
