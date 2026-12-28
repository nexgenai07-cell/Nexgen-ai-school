/**
 * Behavior log modal view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { behaviorLogSchema } from "@/schemas/teacher.schema";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, X, Loader2, Save } from "lucide-react";

// ─── Create/Edit Behavior Log Modal

/**
 * Renders the behavior log modal component.
 */
const BehaviorLogModal = ({ isOpen, log, onClose, onSave, loading, students }) => {
  const [formData, setFormData] = useState({
    student: "",
    type: "positive",
    severity: "low",
    description: "",
    action_taken: "",
    date: new Date().toISOString().split('T')[0],
  });

  useEffect(() => {
    if (log) {
      setFormData({
        student: log.student || log.student_id || "",
        type: log.type || "positive",
        severity: log.severity || "low",
        description: log.description || "",
        action_taken: log.action_taken || "",
        date: log.date || new Date().toISOString().split('T')[0],
      });
    } else {
      setFormData({
        student: "",
        type: "positive",
        severity: "low",
        description: "",
        action_taken: "",
        date: new Date().toISOString().split('T')[0],
      });
    }
  }, [log]);

  const { errors, validate } = useZodValidation(behaviorLogSchema, formData, isOpen);

  if (!isOpen) return null;

  /**
   * Event handler for change.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  /**
   * Event handler for submit.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-lg bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <ShieldAlert className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">{log ? "Edit Behavior Log" : "Add Behavior Log"}</p>
                <h3 className="text-base sm:text-lg font-bold">{log ? "Update Record" : "New Behavior Log"}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <form noValidate onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Student *</label>
            <select
              name="student"
              value={formData.student}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              <option value="">Select Student</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>{s.user_name || s.name || "Unknown"}</option>
              ))}
            </select>
            <FieldError message={errors.student} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Type *</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="positive">Positive</option>
                <option value="negative">Negative</option>
              </select>
              <FieldError message={errors.type} />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Severity *</label>
              <select
                name="severity"
                value={formData.severity}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
              <FieldError message={errors.severity} />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Date *</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            <FieldError message={errors.date} />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              placeholder="Describe the behavior..."
            />
            <FieldError message={errors.description} />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Action Taken (Optional)</label>
            <textarea
              name="action_taken"
              value={formData.action_taken}
              onChange={handleChange}
              rows={2}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
              placeholder="What action was taken?"
            />
            <FieldError message={errors.action_taken} />
          </div>

          <div className="sticky bottom-0 bg-white border-t border-gray-100 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 sm:py-4 flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  {log ? "Update Log" : "Save Log"}
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default BehaviorLogModal;
