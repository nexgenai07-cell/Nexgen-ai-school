/**
 * Utils view.
 */

import { AlertCircle, CheckCircle, Calendar, Trophy, Clock } from "lucide-react";

// --- API Endpoints

// --- Helper Functions
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

/**
 * Loads status.
 */
export const getStatus = (dateString) => {
  if (!dateString) return { label: "Upcoming", color: "bg-blue-50 text-blue-700 border-blue-200" };
  const eventDate = new Date(dateString);
  const now = new Date();
  const diffDays = Math.ceil((eventDate - now) / (1000 * 60 * 60 * 24));
  
  if (diffDays < 0) return { label: "Completed", color: "bg-gray-50 text-gray-700 border-gray-200" };
  if (diffDays <= 7) return { label: "Upcoming", color: "bg-yellow-50 text-yellow-700 border-yellow-200" };
  return { label: "Scheduled", color: "bg-blue-50 text-blue-700 border-blue-200" };
};

/**
 * Loads status color.
 */
export const getStatusColor = (status) => {
  const colors = {
    upcoming: "bg-blue-50 text-blue-700 border-blue-200",
    ongoing: "bg-green-50 text-green-700 border-green-200",
    completed: "bg-gray-50 text-gray-700 border-gray-200",
    cancelled: "bg-red-50 text-red-700 border-red-200",
    scheduled: "bg-purple-50 text-purple-700 border-purple-200",
  };
  return colors[status] || "bg-gray-50 text-gray-700 border-gray-200";
};

/**
 * Loads status icon.
 */
export const getStatusIcon = (status) => {
  const icons = {
    upcoming: <Clock className="w-3 h-3" />,
    ongoing: <CheckCircle className="w-3 h-3" />,
    completed: <Trophy className="w-3 h-3" />,
    cancelled: <AlertCircle className="w-3 h-3" />,
    scheduled: <Calendar className="w-3 h-3" />,
  };
  return icons[status] || null;
};

/**
 * Loads status label.
 */
export const getStatusLabel = (status) => {
  const labels = {
    upcoming: "Upcoming",
    ongoing: "Ongoing",
    completed: "Completed",
    cancelled: "Cancelled",
    scheduled: "Scheduled",
  };
  return labels[status] || status || "Unknown";
};
