import { CheckCircle, Clock, Upload, AlertCircle } from "lucide-react";

// ─── Constants ──────────────────────────────────────────────────────────

export const ASSIGNMENT_STATUS = {
  draft: { label: "Draft", color: "bg-gray-100 text-gray-700 border-gray-200" },
  published: { label: "Published", color: "bg-blue-100 text-blue-700 border-blue-200" },
  active: { label: "Active", color: "bg-emerald-100 text-emerald-700 border-emerald-200" },
  completed: { label: "Completed", color: "bg-purple-100 text-purple-700 border-purple-200" },
  archived: { label: "Archived", color: "bg-amber-100 text-amber-700 border-amber-200" },
};

export const SUBMISSION_STATUS = {
  pending: { label: "Pending", color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
  submitted: { label: "Submitted", color: "bg-blue-100 text-blue-700 border-blue-200", icon: Upload },
  graded: { label: "Graded", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle },
  late: { label: "Late", color: "bg-red-100 text-red-700 border-red-200", icon: AlertCircle },
};
