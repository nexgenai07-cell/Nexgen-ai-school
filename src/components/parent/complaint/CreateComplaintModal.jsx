/**
 * Create complaint modal view.
 */

import { getFieldErrors } from "@/hooks/useZodValidation";
import { parentComplaintSchema } from "@/schemas/portal.schema";
import FieldError from "@/components/shared/forms/FieldError";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, AlertCircle, Send, Loader2 } from "lucide-react";
import { COMPLAINT_TYPES, SEVERITY_LEVELS } from "./constants";

// ─── Create Complaint Modal

/**
 * Renders the create complaint modal component.
 */
const CreateComplaintModal = ({ isOpen, onClose, onSubmit, loading, children }) => {
  const [formData, setFormData] = useState({
    title: "",
    complaint_type: "",
    description: "",
    severity: "medium",
    student_id: "",
    against_user: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) {
      setFormData({
        title: "",
        complaint_type: "",
        description: "",
        severity: "medium",
        student_id: "",
        against_user: "",
      });
      setErrors({});
    }
  }, [isOpen]);

  /**
   * Event handler for change.
   */
  const handleChange = (field, value) => {
    setFormData({ ...formData, [field]: value });
    if (errors[field]) {
      setErrors({ ...errors, [field]: null });
    }
  };

  /**
   * Event handler for submit.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = getFieldErrors(parentComplaintSchema, formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit(formData);
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: "spring", damping: 25 }}
        className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-white rounded-t-2xl border-b border-gray-100 px-6 py-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-indigo-600" />
            Submit Complaint
          </h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form noValidate onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Title*/}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Brief summary of your complaint"
              value={formData.title}
              onChange={(e) => handleChange("title", e.target.value)}
              className={`w-full px-4 py-2.5 border ${errors.title ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm`}
            />
            {errors.title && <p className="text-xs text-red-500 mt-1">{errors.title}</p>}
          </div>

          {/* Complaint Type*/}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Complaint Type <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.complaint_type}
              onChange={(e) => handleChange("complaint_type", e.target.value)}
              className={`w-full px-4 py-2.5 border ${errors.complaint_type ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm`}
            >
              <option value="">Select type...</option>
              {COMPLAINT_TYPES.map((type) => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>
            {errors.complaint_type && <p className="text-xs text-red-500 mt-1">{errors.complaint_type}</p>}
          </div>

          {/* Student/Child*/}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Related Child <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.student_id}
              onChange={(e) => handleChange("student_id", e.target.value)}
              className={`w-full px-4 py-2.5 border ${errors.student_id ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm`}
            >
              <option value="">Select a child...</option>
              {children.map((child) => (
                <option key={child.id} value={child.student || child.id}>
                  {child.student_name || child.name || `Child ${child.id}`}
                </option>
              ))}
            </select>
            {errors.student_id && <p className="text-xs text-red-500 mt-1">{errors.student_id}</p>}
          </div>

          {/* Severity*/}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Severity</label>
            <div className="grid grid-cols-3 gap-3">
              {SEVERITY_LEVELS.map((level) => (
                <button
                  key={level.value}
                  type="button"
                  onClick={() => handleChange("severity", level.value)}
                  className={`px-4 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                    formData.severity === level.value
                      ? `${level.color} border-current`
                      : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {level.label}
                </button>
              ))}
            </div>
          </div>

          {/* Description*/}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={4}
              placeholder="Please provide detailed information about your complaint..."
              value={formData.description}
              onChange={(e) => handleChange("description", e.target.value)}
              className={`w-full px-4 py-2.5 border ${errors.description ? 'border-red-500' : 'border-gray-200'} rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm resize-none`}
            />
            {errors.description && <p className="text-xs text-red-500 mt-1">{errors.description}</p>}
          </div>

          {/* Against User (Optional)*/}
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Against (Optional)
            </label>
            <input
              type="text"
              placeholder="Name of person involved (if any)"
              value={formData.against_user}
              onChange={(e) => handleChange("against_user", e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
            />
<FieldError message={errors.against_user} />
          </div>

          {/* Buttons*/}
          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-5 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  Submit Complaint
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default CreateComplaintModal;
