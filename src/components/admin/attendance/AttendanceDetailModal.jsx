/**
 * Attendance detail modal view.
 */

import { Edit, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { STATUS_BADGE, STATUS_ICON, STATUS_LABELS } from "./constants";

/**
 * Renders the attendance detail modal component.
 */
const AttendanceDetailModal = ({ record, onClose, onEdit }) => {
  /**
   * Loads student name.
   */
  const getStudentName = (student) => {
    if (!student) return "—";
    return String(student);
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9999]" onClick={onClose} />
      <div className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-4">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-hidden">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-4 sm:px-6 py-4 sm:py-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg sm:text-xl font-bold text-white">Attendance Details</h2>
                <p className="text-xs sm:text-sm text-white/80 mt-0.5">{getStudentName(record.student)} - {record.date}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-6 space-y-4">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Student</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{getStudentName(record.student)}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Class</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{record.class ? String(record.class) : "—"}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Date</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{record.date || "—"}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Status</p>
                <Badge className={`${STATUS_BADGE[record.status] || "bg-gray-50 text-gray-700 border-gray-200"} border font-medium px-3 py-1 mt-1`}>
                  {STATUS_ICON[record.status]}
                  {STATUS_LABELS[record.status] || record.status || "Unknown"}
                </Badge>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Time In</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{record.time_in || "-"}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 sm:p-4">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Time Out</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{record.time_out || "-"}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 sm:p-4 col-span-2">
                <p className="text-xs text-gray-500 uppercase tracking-wider">Teacher</p>
                <p className="text-sm font-semibold text-gray-900 mt-1">{record.teacher ? String(record.teacher) : "—"}</p>
              </div>
              {record.remarks && (
                <div className="bg-gray-50 rounded-xl p-3 sm:p-4 col-span-2">
                  <p className="text-xs text-gray-500 uppercase tracking-wider">Remarks</p>
                  <p className="text-sm text-gray-900 mt-1">{record.remarks}</p>
                </div>
              )}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
              <button
                onClick={onClose}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all"
              >
                Close
              </button>
              <button
                onClick={onEdit}
                className="flex-1 px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg shadow-blue-600/25"
              >
                <Edit className="w-4 h-4 inline mr-2" />
                Edit Record
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AttendanceDetailModal;
