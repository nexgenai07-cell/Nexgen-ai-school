/**
 * Create / edit leave request modal.
 *
 * The backend requires the teacher's Employee ID when a leave is created.
 * It is read from the teacher profile.
 */

import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { toast } from "react-hot-toast";
import { Calendar, Loader2, X } from "lucide-react";

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { leaveSchema } from "@/schemas/teacher.schema";
import { fetchProfile } from "@/store/teacher/teacherThunks";
import { selectTeacherProfile } from "@/store/teacher/teacherSlice";

/** Blank form values. */
const EMPTY_FORM = { leave_type: "", start_date: "", end_date: "", reason: "" };

const LEAVE_TYPES = [
  ["sick", "Sick Leave"],
  ["casual", "Casual Leave"],
  ["annual", "Annual Leave"],
  ["emergency", "Emergency Leave"],
  ["maternity", "Maternity Leave"],
  ["paternity", "Paternity Leave"],
  ["other", "Other"],
];

const inputClass =
  "w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500";

const LeaveFormModal = ({ isOpen, leaveToEdit, onClose, onSave, loading }) => {
  const dispatch = useDispatch();
  const profile = useSelector(selectTeacherProfile);
  const [formData, setFormData] = useState(EMPTY_FORM);

  // Load the profile if it is not in the store yet
  useEffect(() => {
    if (!profile) dispatch(fetchProfile());
  }, [dispatch, profile]);

  // Fill the form when editing, reset it when creating
  useEffect(() => {
    setFormData(
      leaveToEdit
        ? {
            leave_type: leaveToEdit.leave_type || "",
            start_date: leaveToEdit.start_date || "",
            end_date: leaveToEdit.end_date || "",
            reason: leaveToEdit.reason || "",
          }
        : EMPTY_FORM
    );
  }, [leaveToEdit, isOpen]);

  const { errors, validate } = useZodValidation(leaveSchema, formData, isOpen);

  if (!isOpen) return null;

  /** Updates a single form field. */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  /** Validates and submits the form. */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    // An existing leave already has its employee
    if (leaveToEdit) return onSave(formData);

    const employeeId = profile?.employee?.id ?? profile?.employee;
    if (!employeeId) {
      return toast.error("Employee record link nahi hai. Admin se rabta karein.");
    }
    onSave({ ...formData, employee: employeeId });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop: click to close */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5 text-white">
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <Calendar className="h-5 w-5" />
            {leaveToEdit ? "Update Leave" : "Apply for Leave"}
          </h3>
          <button type="button" onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form noValidate onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Leave type */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Leave Type *</label>
            <select name="leave_type" value={formData.leave_type} onChange={handleChange} className={inputClass}>
              <option value="">Select leave type</option>
              {LEAVE_TYPES.map(([value, label]) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
            <FieldError message={errors.leave_type} />
          </div>

          {/* Date range */}
          <div className="grid grid-cols-2 gap-3">
            {[["start_date", "Start Date"], ["end_date", "End Date"]].map(([name, label]) => (
              <div key={name}>
                <label className="text-sm font-medium text-gray-700 block mb-1">{label} *</label>
                <input type="date" name={name} value={formData[name]} onChange={handleChange} className={inputClass} />
                <FieldError message={errors[name]} />
              </div>
            ))}
          </div>

          {/* Reason */}
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Reason *</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={handleChange}
              rows={3}
              placeholder="Please provide a reason for your leave request..."
              className={`${inputClass} resize-none`}
            />
            <FieldError message={errors.reason} />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-2 pt-3 border-t border-gray-100">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg disabled:opacity-50"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {leaveToEdit ? "Update Leave" : "Submit Request"}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default LeaveFormModal;