/**
 * Constants view.
 */

import { AlertCircle, CheckCircle, Clock, Award } from "lucide-react";

//  CONSTANTS
export const STATUS_STYLES = {
  active: "bg-green-100 text-green-700 border-green-200",
  upcoming: "bg-blue-100 text-blue-700 border-blue-200",
  completed: "bg-gray-100 text-gray-700 border-gray-200",
  cancelled: "bg-red-100 text-red-700 border-red-200",
};

export const STATUS_ICONS = {
  active: <CheckCircle className="w-3 h-3" />,
  upcoming: <Clock className="w-3 h-3" />,
  completed: <Award className="w-3 h-3" />,
  cancelled: <AlertCircle className="w-3 h-3" />,
};

export const STATUS_LABELS = {
  active: "Active",
  upcoming: "Upcoming",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const EXAM_TYPES = {
  midterm: "Midterm",
  final: "Final",
  quiz: "Quiz",
  practical: "Practical",
  assignment: "Assignment",
  annual: "Annual",
};

export const QUESTION_TYPES = {
  mcq: "Multiple Choice",
  subjective: "Subjective",
  true_false: "True/False",
  fill_blank: "Fill in the Blank",
  matching: "Matching",
};

export const GRADE_COLORS = {
  "A+": "bg-green-100 text-green-700 border-green-200",
  "A": "bg-green-100 text-green-700 border-green-200",
  "A-": "bg-green-100 text-green-700 border-green-200",
  "B+": "bg-blue-100 text-blue-700 border-blue-200",
  "B": "bg-blue-100 text-blue-700 border-blue-200",
  "B-": "bg-blue-100 text-blue-700 border-blue-200",
  "C+": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "C": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "C-": "bg-yellow-100 text-yellow-700 border-yellow-200",
  "D": "bg-red-100 text-red-700 border-red-200",
  "F": "bg-red-100 text-red-700 border-red-200",
};
