/**
 * Definitions and helpers for constants.
 */

import { Calendar, Users, CalendarDays } from "lucide-react";


export const PTM_TYPES = {
  term_review: { label: "Term Review", color: "bg-blue-50 text-blue-700 border-blue-200" },
  parent_teacher: { label: "Parent-Teacher", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  open_house: { label: "Open House", color: "bg-purple-50 text-purple-700 border-purple-200" },
  orientation: { label: "Orientation", color: "bg-amber-50 text-amber-700 border-amber-200" },
};

export const MEETING_STATUS = {
  scheduled: { label: "Scheduled", color: "bg-blue-50 text-blue-700 border-blue-200" },
  ongoing: { label: "Ongoing", color: "bg-amber-50 text-amber-700 border-amber-200" },
  completed: { label: "Completed", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  cancelled: { label: "Cancelled", color: "bg-red-50 text-red-700 border-red-200" },
};

export const TABS = [
  { id: "ptm", label: "PTM Events", icon: Calendar },
  { id: "meetings", label: "Meetings", icon: CalendarDays },
  { id: "attendees", label: "Attendees", icon: Users },
];
