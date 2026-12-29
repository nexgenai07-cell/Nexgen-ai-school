/**
 * Attendance modal view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { busAttendanceSchema } from "@/schemas/operations.schema";
import { X, RefreshCw, CheckCircle, CalendarDays } from "lucide-react";
import Button from "@/components/ui/Button";

/**
 * Renders the attendance modal component.
 */
const AttendanceModal = ({ isOpen, onClose, mode, formData, setFormData, onSave, loading, busStudents }) => {
  const { errors, validate } = useZodValidation(busAttendanceSchema, formData, isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[95%] sm:max-w-lg bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-xl sm:rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg flex items-center gap-2">
            <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            {mode === "add" ? "Add Transport Attendance" : "Edit Transport Attendance"}
          </h3>
          <button onClick={onClose} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-1">Bus Student <span className="text-red-500">*</span></label>
            <select
              value={formData.bus_student || ""}
              onChange={(e) => setFormData({ ...formData, bus_student: e.target.value })}
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2.5 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm sm:text-base"
            >
              <option value="">Select bus student...</option>
              {busStudents.map((bs) => {
                const studentName = bs.student_name || bs.student?.name || `Student ${bs.student}`;
                const busNo = bs.bus_no || bs.bus?.bus_no || `Bus ${bs.bus}`;
                return (
                  <option key={bs.id} value={bs.id}>
                    {studentName} - {busNo}
                  </option>
                );
              })}
            </select>
<FieldError message={errors.bus_student} />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-1">Date <span className="text-red-500">*</span></label>
            <input
              type="date"
              value={formData.date || ""}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2.5 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm sm:text-base"
            />
<FieldError message={errors.date} />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-1">Boarded</label>
            <select
              value={formData.boarded ? "true" : "false"}
              onChange={(e) => setFormData({ ...formData, boarded: e.target.value === "true" })}
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2.5 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm sm:text-base"
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
<FieldError message={errors.boarded} />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-1">Dropped</label>
            <select
              value={formData.dropped ? "true" : "false"}
              onChange={(e) => setFormData({ ...formData, dropped: e.target.value === "true" })}
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2.5 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm sm:text-base"
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
<FieldError message={errors.dropped} />
          </div>
          <div>
            <label className="block text-xs sm:text-sm font-medium text-gray-600 mb-1">Boarding Time</label>
            <input
              type="time"
              value={formData.boarding_time || ""}
              onChange={(e) => setFormData({ ...formData, boarding_time: e.target.value })}
              className="w-full px-3 sm:px-4 py-1.5 sm:py-2.5 border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm sm:text-base"
            />
<FieldError message={errors.boarding_time} />
          </div>
        </div>

        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 bg-gray-50/50 rounded-b-xl sm:rounded-b-2xl">
          <Button onClick={onClose} disabled={loading} variant="outline" size="sm" className="w-full sm:w-auto min-h-[36px] sm:min-h-[40px]">Cancel</Button>
          <Button onClick={() => validate() && onSave()} disabled={loading} variant="primary" size="sm" className="w-full sm:w-auto min-h-[36px] sm:min-h-[40px]">
            {loading ? <RefreshCw className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 animate-spin" /> : <CheckCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />}
            {mode === "add" ? "Add Attendance" : "Save Changes"}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AttendanceModal;
