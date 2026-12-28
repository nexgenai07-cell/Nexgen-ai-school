import { Clock, CheckCircle, XCircle, RefreshCw } from "lucide-react";

// ─── Constants ──────────────────────────────────────────────────────────

export const COMPLAINT_STATUS = {
  pending: { label: "Pending", color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock },
  in_progress: { label: "In Progress", color: "bg-blue-100 text-blue-700 border-blue-200", icon: RefreshCw },
  resolved: { label: "Resolved", color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle },
  rejected: { label: "Rejected", color: "bg-red-100 text-red-700 border-red-200", icon: XCircle },
};

export const COMPLAINT_TYPES = {
  academic: { label: "Academic", color: "bg-blue-100 text-blue-700 border-blue-200" },
  behavioral: { label: "Behavioral", color: "bg-red-100 text-red-700 border-red-200" },
  administrative: { label: "Administrative", color: "bg-purple-100 text-purple-700 border-purple-200" },
  transport: { label: "Transport", color: "bg-amber-100 text-amber-700 border-amber-200" },
  canteen: { label: "Canteen", color: "bg-orange-100 text-orange-700 border-orange-200" },
  facility: { label: "Facility", color: "bg-cyan-100 text-cyan-700 border-cyan-200" },
  teacher: { label: "Teacher", color: "bg-rose-100 text-rose-700 border-rose-200" },
  other: { label: "Other", color: "bg-gray-100 text-gray-700 border-gray-200" },
};
