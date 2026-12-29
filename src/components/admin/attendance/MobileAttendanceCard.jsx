/**
 * Mobile attendance card view.
 */

import { Edit, Trash2, Calendar, Clock, User } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { STATUS_BADGE, STATUS_ICON, STATUS_LABELS } from "./constants";

/**
 * Renders the mobile attendance card component.
 */
const MobileAttendanceCard = ({ record, onView, onEdit, onDelete }) => {
  const statusBadge = STATUS_BADGE[record.status] || "bg-gray-50 text-gray-700 border-gray-200";
  const statusIcon = STATUS_ICON[record.status];
  const statusLabel = STATUS_LABELS[record.status] || record.status || "Unknown";
  
  /**
   * Loads student name.
   */
  const getStudentName = (student) => {
    if (!student) return "—";
    return String(student);
  };

  /**
   * Loads student initial.
   */
  const getStudentInitial = (student) => {
    if (!student) return "S";
    const name = String(student);
    return name.charAt(0) || "S";
  };

  return (
    <div 
      className="bg-white rounded-xl border border-gray-200 p-4 hover:border-blue-300 transition-all cursor-pointer"
      onClick={() => onView(record)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div className="w-10 h-10 shrink-0 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm font-semibold">
            {getStudentInitial(record.student)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-medium text-gray-900 text-sm truncate">{getStudentName(record.student)}</p>
            <div className="flex items-center gap-2 mt-0.5 flex-wrap">
              <Badge className="bg-indigo-50 text-indigo-700 border-indigo-200 text-[10px] px-2 py-0.5">
                {record.class ? String(record.class) : "—"}
              </Badge>
              <Badge className={`${statusBadge} text-[10px] px-2 py-0.5 flex items-center gap-1`}>
                {statusIcon}
                {statusLabel}
              </Badge>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(record); }}
            className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); onDelete(record); }}
            className="p-1.5 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>{record.date || "—"}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5" />
          <span>In: {record.time_in || "-"}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <User className="w-3.5 h-3.5" />
          <span className="truncate max-w-[80px]">{record.teacher ? String(record.teacher) : "—"}</span>
        </div>
      </div>
      
      {record.remarks && (
        <p className="text-xs text-gray-400 mt-2 truncate">{record.remarks}</p>
      )}
    </div>
  );
};

export default MobileAttendanceCard;
