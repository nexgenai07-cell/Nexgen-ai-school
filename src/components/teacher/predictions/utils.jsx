/**
 * Prediction module helpers.
 *
 * Note: the API returns no performance percentage. The percentages and,
 * where needed, risk levels below are estimates derived on the frontend.
 */

import { AlertCircle, CheckCircle, AlertTriangle, TrendingUp, Shield, Award } from "lucide-react";

/** Text patterns, checked in order ("below average" must come before "average"). */
const PERFORMANCE_LEVELS = [
  { match: /below|poor|fail/, percentage: 40, risk: "high" },
  { match: /excellent|outstanding/, percentage: 90, risk: "low" },
  { match: /above|good/, percentage: 75, risk: "low" },
  { match: /average|moderate/, percentage: 60, risk: "medium" },
];

/** Estimates for letter grades. */
const GRADE_LEVELS = {
  "a+": { percentage: 95, risk: "low" },
  a: { percentage: 85, risk: "low" },
  b: { percentage: 75, risk: "low" },
  c: { percentage: 65, risk: "medium" },
  d: { percentage: 55, risk: "medium" },
  f: { percentage: 30, risk: "high" },
};

/** Finds the level described by a performance or grade prediction. */
const findLevel = (prediction) => {
  const value = prediction.value?.trim().toLowerCase() || "";
  if (prediction.prediction_type === "grade") return GRADE_LEVELS[value];
  if (prediction.prediction_type === "performance") {
    return PERFORMANCE_LEVELS.find((level) => level.match.test(value));
  }
  return undefined;
};

/** Normalises list responses into an array. */
export const extractArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  return payload?.results || payload?.data || [];
};

/** Formats a date for display. */
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

/** Returns "low", "medium" or "high". */
export const getRiskLevel = (prediction) => {
  if (prediction.prediction_type === "risk") {
    const value = prediction.value?.toLowerCase() || "";
    if (value.includes("high")) return "high";
    if (value.includes("medium") || value.includes("moderate")) return "medium";
    if (value.includes("low")) return "low";
  }

  const level = findLevel(prediction);
  if (level) return level.risk;

  // Fallback to the numeric risk score
  const score = parseFloat(prediction.risk_score) || 0;
  if (score <= 10) return "low";
  if (score <= 20) return "medium";
  return "high";
};

/** Estimated performance percentage (50 when it cannot be determined). */
export const getPerformancePercentage = (prediction) => {
  if (prediction.prediction_type === "risk") {
    const score = parseFloat(prediction.risk_score) || 0;
    return Math.round(Math.max(0, 100 - score * 2));
  }
  return findLevel(prediction)?.percentage ?? 50;
};

/** Text shown for a prediction. */
export const getPredictionDisplay = (prediction) => prediction.value || "N/A";

/** Shared badge markup. */
const renderBadge = ({ icon: Icon, className, label }) => (
  <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${className}`}>
    <Icon className="w-3 h-3" />
    {label}
  </span>
);

const RISK_BADGES = {
  low: { icon: CheckCircle, className: "bg-emerald-100 text-emerald-700 border-emerald-200", label: "Low Risk" },
  medium: { icon: AlertTriangle, className: "bg-amber-100 text-amber-700 border-amber-200", label: "Medium Risk" },
  high: { icon: AlertCircle, className: "bg-red-100 text-red-700 border-red-200", label: "High Risk" },
};

const TYPE_BADGES = {
  performance: { icon: TrendingUp, className: "bg-blue-100 text-blue-700 border-blue-200", label: "Performance" },
  risk: { icon: Shield, className: "bg-purple-100 text-purple-700 border-purple-200", label: "Risk" },
  grade: { icon: Award, className: "bg-indigo-100 text-indigo-700 border-indigo-200", label: "Grade" },
};

/** Badge for a risk level. */
export const getRiskBadge = (riskLevel) => renderBadge(RISK_BADGES[riskLevel] || RISK_BADGES.low);

/** Badge for a prediction type. */
export const getPredictionTypeBadge = (type) => renderBadge(TYPE_BADGES[type] || TYPE_BADGES.performance);

/** Text colour for a percentage. */
export const getPerformanceColor = (percentage) => {
  if (percentage >= 80) return "text-emerald-600 bg-emerald-50";
  if (percentage >= 60) return "text-amber-600 bg-amber-50";
  return "text-red-600 bg-red-50";
};

/** Initials from the first and last name. */
export const getInitials = (name) => {
  if (!name || name === "Unknown") return "U";
  const parts = name.trim().split(" ");
  const last = parts.length > 1 ? parts[parts.length - 1].charAt(0) : "";
  return (parts[0].charAt(0) + last).toUpperCase();
};

/** Stable avatar colour for a student. */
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
  return colors[(id || 0) % colors.length];
};

/** Framer Motion variants for the card grid. */
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", damping: 12, stiffness: 100 } },
};