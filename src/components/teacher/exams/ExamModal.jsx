/**
 * Exam modal view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { examSchema } from "@/schemas/teacher.schema";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { BookMarked, X, Loader2, Save } from "lucide-react";

// ─── Create/Edit Exam Modal

/**
 * Renders the exam modal component.
 */
const ExamModal = ({ isOpen, exam, onClose, onSave, loading, classes, subjects }) => {
  const [formData, setFormData] = useState({
    name: "",
    class_obj: "",
    subject: "",
    teacher: "",
    exam_type: "annual",
    date: "",
    total_marks: 100,
    description: "",
  });

  useEffect(() => {
    if (exam) {
      setFormData({
        name: exam.name || "",
        class_obj: exam.class_obj || exam.class_id || "",
        subject: exam.subject || exam.subject_id || "",
        teacher: exam.teacher || exam.teacher_id || "",
        exam_type: exam.exam_type || "annual",
        date: exam.date || "",
        total_marks: exam.total_marks || 100,
        description: exam.description || "",
      });
    } else {
      setFormData({
        name: "",
        class_obj: "",
        subject: "",
        teacher: "",
        exam_type: "annual",
        date: "",
        total_marks: 100,
        description: "",
      });
    }
  }, [exam]);

  const { errors, validate } = useZodValidation(examSchema, formData, isOpen);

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

  const examTypes = [
    { value: "annual", label: "Annual" },
    // { value: "mid_term", label: "Mid Term" },
    // { value: "final_term", label: "Final Term" },
    { value: "final_term", label: " Term" },
    { value: "quiz", label: "Quiz" },
    // { value: "test", label: "Test" },
  ];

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
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <BookMarked className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">{exam ? "Edit Exam" : "Create Exam"}</p>
                <h3 className="text-base sm:text-lg font-bold">{exam ? exam.name || "Exam" : "New Exam"}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <form noValidate onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Exam Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="e.g. Final Term Math"
            />
            <FieldError message={errors.name} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Class *</label>
              <select
                name="class_obj"
                value={formData.class_obj}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Class</option>
                {classes.map((cls) => (
                  <option key={cls.id} value={cls.id}>{cls.name}</option>
                ))}
              </select>
              <FieldError message={errors.class_obj} />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Subject *</label>
              <select
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="">Select Subject</option>
                {subjects.map((sub) => (
                  <option key={sub.id} value={sub.id}>{sub.name}</option>
                ))}
              </select>
              <FieldError message={errors.subject} />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Exam Type *</label>
              <select
                name="exam_type"
                value={formData.exam_type}
                onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {examTypes.map((type) => (
                  <option key={type.value} value={type.value}>{type.label}</option>
                ))}
              </select>
              <FieldError message={errors.exam_type} />
            </div>
            <div>
              <label className="text-sm font-medium text-gray-700 block mb-1">Date *</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <FieldError message={errors.date} />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Total Marks</label>
            <input
              type="number"
              name="total_marks"
              value={formData.total_marks}
              onChange={handleChange}
              min="1"
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <FieldError message={errors.total_marks} />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
              placeholder="Additional details about the exam..."
            />
            <FieldError message={errors.description} />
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
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  {exam ? "Update Exam" : "Create Exam"}
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ExamModal;
