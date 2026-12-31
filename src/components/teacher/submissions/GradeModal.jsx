/**
 * Grade modal view.
 */

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { X, Loader2, Award, Save } from "lucide-react";
import { formatDate, getStatusBadge, getGradeLetter } from "./utils";

// ─── Grade Modal

/**
 * Renders the grade modal component.
 */
const GradeModal = ({ isOpen, submission, onClose, onGrade, loading, gradeScale }) => {
  const [marks, setMarks] = useState("");
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    if (submission) {
      setMarks(submission.marks_obtained !== undefined && submission.marks_obtained !== null ? String(submission.marks_obtained) : "");
      setFeedback(submission.feedback || "");
    }
  }, [submission]);

  if (!isOpen || !submission) return null;

  const totalMarks = submission.assignment?.total_marks || submission.total_marks || 100;
  const currentMarks = parseFloat(marks);
  // const isValid = !isNaN(currentMarks) && currentMarks >= 0 && currentMarks <= totalMarks;
  const isValid = Number.isInteger(currentMarks) && currentMarks >= 0 && currentMarks <= totalMarks;
  
  //  Use API fields with fallbacks
  const studentName = submission.student_name || submission.student?.name || "Student";
  const assignmentTitle = submission.assignment_title || submission.assignment?.title || "Unknown";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-md bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Award className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Grade Submission</p>
                <h3 className="text-base sm:text-lg font-bold">{studentName}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="bg-gray-50 rounded-xl p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Assignment</span>
              <span className="font-medium text-gray-800">{assignmentTitle}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Student</span>
              <span className="font-medium text-gray-800">{studentName}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Submitted</span>
              <span className="font-medium text-gray-800">{formatDate(submission.submitted_at || submission.created_at)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500">Status</span>
              {getStatusBadge(submission.status)}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Marks Obtained (out of {totalMarks})
            </label>
            <input
              type="number"
              min="0"
              max={totalMarks}
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
              placeholder={`Enter marks (0-${totalMarks})`}
            />
            {marks && !isValid && (
              <p className="text-xs text-red-500 mt-1">
                Please enter a valid mark between 0 and {totalMarks}
              </p>
            )}
            {isValid && (
              <div className="mt-2 flex items-center gap-3 text-sm">
                <span className="text-gray-500">Grade:</span>
                <span className="font-bold text-emerald-600">
                  {getGradeLetter(currentMarks, totalMarks, gradeScale)}
                </span>
                <span className="text-gray-400">|</span>
                <span className="text-gray-500">
                  {((currentMarks / totalMarks) * 100).toFixed(1)}%
                </span>
              </div>
            )}
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">
              Feedback (Optional)
            </label>
            <textarea
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all resize-none"
              placeholder="Add feedback for the student..."
            />
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto"
          >
            Cancel
          </button>
          <button
            onClick={() => onGrade(submission.id, { marks_obtained: parseFloat(marks), feedback })}
            disabled={loading || !isValid}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Grade
              </>
            )}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default GradeModal;
