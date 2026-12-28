import { X, CheckCircle, Clock, RefreshCw } from "lucide-react";

// ─── Constants ──────────────────────────────────────────────────────────

export const COMPLAINT_TYPES = [
  { value: "academic", label: "Academic" },
  { value: "behavioral", label: "Behavioral" },
  { value: "administrative", label: "Administrative" },
  { value: "transport", label: "Transport" },
  { value: "canteen", label: "Canteen" },
  { value: "facility", label: "Facility" },
  { value: "teacher", label: "Teacher Related" },
  { value: "other", label: "Other" },
];

export const SEVERITY_LEVELS = [
  { value: "low", label: "Low", color: "bg-green-50 text-green-700 border-green-200" },
  { value: "medium", label: "Medium", color: "bg-amber-50 text-amber-700 border-amber-200" },
  { value: "high", label: "High", color: "bg-red-50 text-red-700 border-red-200" },
];

export const STATUS_CONFIG = {
  pending: { label: "Pending", color: "bg-amber-50 text-amber-700 border-amber-200", icon: Clock },
  in_progress: { label: "In Progress", color: "bg-blue-50 text-blue-700 border-blue-200", icon: RefreshCw },
  resolved: { label: "Resolved", color: "bg-emerald-50 text-emerald-700 border-emerald-200", icon: CheckCircle },
  rejected: { label: "Rejected", color: "bg-red-50 text-red-700 border-red-200", icon: X },
};

export const ITEMS_PER_PAGE = 10;
