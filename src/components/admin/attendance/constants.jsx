/**
 * Constants view.
 */

import { Calendar, Clock, CheckCircle, XCircle, FileText } from "lucide-react";

// Status badge configurations
export const STATUS_BADGE = {
  present: "bg-emerald-50 text-emerald-700 border-emerald-200",
  absent: "bg-rose-50 text-rose-700 border-rose-200",
  late: "bg-amber-50 text-amber-700 border-amber-200",
  excused: "bg-blue-50 text-blue-700 border-blue-200",
  holiday: "bg-purple-50 text-purple-700 border-purple-200",
};

export const STATUS_ICON = {
  present: <CheckCircle className="w-3 h-3 mr-1" />,
  absent: <XCircle className="w-3 h-3 mr-1" />,
  late: <Clock className="w-3 h-3 mr-1" />,
  excused: <FileText className="w-3 h-3 mr-1" />,
  holiday: <Calendar className="w-3 h-3 mr-1" />,
};

export const STATUS_LABELS = {
  present: "Present",
  absent: "Absent",
  late: "Late",
  excused: "Excused",
  holiday: "Holiday",
};
