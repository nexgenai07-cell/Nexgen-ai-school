/**
 * Utils view.
 */

import { AlertCircle, CheckCircle, AlertTriangle, TrendingUp, Shield } from "lucide-react";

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

//  Get risk level from prediction type and value
export const getRiskLevel = (prediction) => {
  // If it's a risk prediction, use the value
  if (prediction.prediction_type === 'risk') {
    const value = prediction.value?.toLowerCase() || '';
    if (value.includes('low')) return 'low';
    if (value.includes('medium') || value.includes('moderate')) return 'medium';
    if (value.includes('high')) return 'high';
  }
  
  // For performance predictions, use the value to determine risk
  if (prediction.prediction_type === 'performance') {
    const value = prediction.value?.toLowerCase() || '';
    if (value.includes('above') || value.includes('excellent') || value.includes('good')) return 'low';
    if (value.includes('average') || value.includes('moderate')) return 'medium';
    if (value.includes('below') || value.includes('poor') || value.includes('failing')) return 'high';
  }
  
  // Default based on risk_score
  const score = parseFloat(prediction.risk_score) || 0;
  if (score <= 10) return 'low';
  if (score <= 20) return 'medium';
  return 'high';
};

//  Get performance percentage from prediction
export const getPerformancePercentage = (prediction) => {
  // Try to extract from value
  const value = prediction.value?.toLowerCase() || '';
  
  if (prediction.prediction_type === 'performance') {
    if (value.includes('excellent') || value.includes('outstanding')) return 90;
    if (value.includes('above average')) return 75;
    if (value.includes('average')) return 60;
    if (value.includes('below average')) return 45;
    if (value.includes('poor') || value.includes('failing')) return 30;
    return 50;
  }
  
  if (prediction.prediction_type === 'risk') {
    const score = parseFloat(prediction.risk_score) || 0;
    return Math.max(0, 100 - score * 2); // Lower risk = higher performance
  }
  
  return 50;
};

//  Get the display value for prediction
export const getPredictionDisplay = (prediction) => {
  if (prediction.prediction_type === 'performance') {
    return prediction.value || 'Average';
  }
  if (prediction.prediction_type === 'risk') {
    return prediction.value || 'Low Risk';
  }
  return prediction.value || 'N/A';
};

/**
 * Loads risk badge.
 */
export const getRiskBadge = (riskLevel) => {
  const config = {
    low: {
      icon: <CheckCircle className="w-3 h-3" />,
      className: "bg-emerald-100 text-emerald-700 border-emerald-200",
      label: "Low Risk",
    },
    medium: {
      icon: <AlertTriangle className="w-3 h-3" />,
      className: "bg-amber-100 text-amber-700 border-amber-200",
      label: "Medium Risk",
    },
    high: {
      icon: <AlertCircle className="w-3 h-3" />,
      className: "bg-red-100 text-red-700 border-red-200",
      label: "High Risk",
    },
  };

  const info = config[riskLevel] || config.low;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${info.className}`}>
      {info.icon}
      {info.label}
    </span>
  );
};

/**
 * Loads performance color.
 */
export const getPerformanceColor = (percentage) => {
  if (percentage >= 80) return "text-emerald-600 bg-emerald-50";
  if (percentage >= 60) return "text-amber-600 bg-amber-50";
  return "text-red-600 bg-red-50";
};

/**
 * Loads prediction type badge.
 */
export const getPredictionTypeBadge = (type) => {
  const config = {
    performance: {
      icon: <TrendingUp className="w-3 h-3" />,
      className: "bg-blue-100 text-blue-700 border-blue-200",
      label: "Performance",
    },
    risk: {
      icon: <Shield className="w-3 h-3" />,
      className: "bg-purple-100 text-purple-700 border-purple-200",
      label: "Risk",
    },
  };
  
  const info = config[type] || config.performance;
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
