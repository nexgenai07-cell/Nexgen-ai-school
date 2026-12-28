/**
 * Definitions and helpers for utils.
 */

// ─── Helper Functions

/**
 * Loads grade info.
 */
export const getGradeInfo = (marks, total, gradeScale = []) => {
  if (!marks || marks === 0 || !total || total === 0) {
    return { grade: "N/A", percentage: 0, color: "bg-gray-100 text-gray-600 border-gray-200" };
  }
  
  const percentage = Math.round((parseFloat(marks) / parseFloat(total)) * 100);
  
  let grade = "F";
  if (gradeScale && gradeScale.length > 0) {
    const matching = gradeScale.find(g => 
      percentage >= g.min_percentage && percentage <= g.max_percentage
    );
    if (matching) grade = matching.grade;
  } else {
    if (percentage >= 90) grade = "A+";
    else if (percentage >= 80) grade = "A";
    else if (percentage >= 70) grade = "B";
    else if (percentage >= 60) grade = "C";
    else if (percentage >= 50) grade = "D";
    else grade = "F";
  }
  
  const colors = {
    "A+": "bg-emerald-100 text-emerald-800 border-emerald-200",
    "A": "bg-emerald-100 text-emerald-800 border-emerald-200",
    "B": "bg-blue-100 text-blue-800 border-blue-200",
    "C": "bg-amber-100 text-amber-800 border-amber-200",
    "D": "bg-amber-100 text-amber-800 border-amber-200",
    "F": "bg-red-100 text-red-800 border-red-200",
    "N/A": "bg-gray-100 text-gray-600 border-gray-200",
  };
  
  return {
    grade,
    percentage,
    color: colors[grade] || colors["N/A"],
  };
};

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
