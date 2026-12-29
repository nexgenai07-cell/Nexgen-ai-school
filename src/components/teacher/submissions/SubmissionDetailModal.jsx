/**
 * Submission detail modal view.
 */

import { motion } from "framer-motion";
import { X, FileText, Award, File, Calendar, User, BookOpen } from "lucide-react";
import { formatDate, getStatusBadge } from "./utils";

// ─── Submission Detail Modal

/**
 * Renders the submission detail modal component.
 */
const SubmissionDetailModal = ({ isOpen, submission, onClose }) => {
  if (!isOpen || !submission) return null;

  //  Use API fields with fallbacks
  const studentName = submission.student_name || submission.student?.name || "Unknown";
  const assignmentTitle = submission.assignment_title || submission.assignment?.title || "Unknown";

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
                <FileText className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Submission Details</p>
                <h3 className="text-base sm:text-lg font-bold">{assignmentTitle}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {getStatusBadge(submission.status)}
            {submission.marks_obtained !== undefined && submission.marks_obtained !== null && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border bg-emerald-100 text-emerald-700 border-emerald-200">
                <Award className="w-3 h-3" />
                {submission.marks_obtained}/{submission.total_marks || submission.assignment?.total_marks || "?"}
              </span>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <User className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Student</p>
                <p className="text-sm text-gray-800">{studentName}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Assignment</p>
                <p className="text-sm text-gray-800">{assignmentTitle}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Submitted</p>
                <p className="text-sm text-gray-800">{formatDate(submission.submitted_at || submission.created_at)}</p>
              </div>
            </div>
            {submission.file && (
              <div className="flex items-start gap-3">
                <File className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">File</p>
                  <a
                    href={submission.file}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-blue-600 hover:underline"
                  >
                    View Submission
                  </a>
                </div>
              </div>
            )}
            {submission.feedback && (
              <div>
                <p className="text-xs text-gray-500 mb-1">Feedback</p>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm leading-relaxed">
                  {submission.feedback}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default SubmissionDetailModal;
