import { GRADE_COLORS } from "./constants";

// ============= HELPERS =============
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const formatDateTime = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getGradeColor = (grade) => {
  return GRADE_COLORS[grade] || "bg-gray-100 text-gray-700 border-gray-200";
};
