/**
 * Exam details modal view.
 */

import { styleRef } from "@/utils/styleRef";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, Award, Printer, Clock as ClockIcon, X, Hash } from "lucide-react";
import { getSubjectName, getClassName, getTeacherName, getStudentName, getExamName, getExamStatus, getPerformanceIcon } from "./utils";

// ─── Exam Details Modal

/**
 * Renders the exam details modal component.
 */
const ExamDetailsModal = ({ exam, result, gradeScale, onClose, onPrint }) => {
  const status = getExamStatus(exam);
  const StatusIcon = status.icon;
  const subjectName = getSubjectName(exam);
  const className = getClassName(exam);
  const teacherName = getTeacherName(exam);
  const studentName = getStudentName(result);
  getExamName(result);
  
  const hasResult = result && result.marks_obtained !== null && result.marks_obtained !== undefined;
  const percentage = hasResult ? parseFloat(result.percentage || ((result.marks_obtained / exam.total_marks) * 100).toFixed(1)) : null;
  const grade = hasResult ? result.grade : null;
  const gpa = hasResult ? result.gpa : null;
  const PerformanceIcon = getPerformanceIcon(percentage);

  /**
   * Helper that handles format date full.
   */
  const formatDateFull = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "N/A";
      return date.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    } catch {
      return "N/A";
    }
  };

  /**
   * Loads exam type color.
   */
  const getExamTypeColor = (type) => {
    const types = {
      term: "bg-purple-100 text-purple-700 border-purple-200",
      annual: "bg-rose-100 text-rose-700 border-rose-200",
      midterm: "bg-blue-100 text-blue-700 border-blue-200",
      final: "bg-emerald-100 text-emerald-700 border-emerald-200",
      quiz: "bg-amber-100 text-amber-700 border-amber-200",
      test: "bg-indigo-100 text-indigo-700 border-indigo-200",
    };
    return types[type?.toLowerCase()] || "bg-gray-100 text-gray-700 border-gray-200";
  };

  useEffect(() => {
    /**
     * Event handler for key down.
     */
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.body.classList.add("overflow-hidden");
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("overflow-hidden");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!exam) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25 }}
        className="relative z-10 w-full max-w-lg max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header*/}
        <div className={`sticky top-0 bg-gradient-to-r ${status.gradient} px-6 py-5 text-white rounded-t-2xl`}>
          <div className="flex items-start justify-between">
            <div className="min-w-0 pr-3">
              <div className="mb-1 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-0.5 text-xs font-medium">
                  <StatusIcon className="h-3.5 w-3.5" />
                  {status.label}
                </span>
                {exam.exam_type && (
                  <span className={`rounded-full px-3 py-0.5 text-xs font-medium ${getExamTypeColor(exam.exam_type)} bg-white/20 text-white border-white/30`}>
                    {exam.exam_type}
                  </span>
                )}
                {hasResult && grade && (
                  <span className="rounded-full px-3 py-0.5 text-xs font-medium bg-emerald-400/30 text-emerald-100">
                    Grade: {grade}
                  </span>
                )}
              </div>
              <h2 className="text-xl font-bold truncate">{exam.name}</h2>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {hasResult && (
                <button
                  onClick={onPrint}
                  className="rounded-lg p-2 transition-colors hover:bg-white/20"
                  title="Print Results"
                >
                  <Printer size={18} />
                </button>
              )}
              <button
                onClick={onClose}
                className="rounded-lg p-2 transition-colors hover:bg-white/20"
              >
                <X size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Content*/}
        <div className="p-6 space-y-5">
          {/* Exam Info*/}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Subject</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">{subjectName}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-3 text-center">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider">Date</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">{formatDateFull(exam.date)}</p>
            </div>
            {className && (
              <div className="bg-gray-50 rounded-lg p-3 text-center">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Class</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{className}</p>
              </div>
            )}
            {exam.total_marks && (
              <div className="bg-gray-50 rounded-lg p-3 text-center">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Total Marks</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{exam.total_marks}</p>
              </div>
            )}
            {teacherName && (
              <div className="bg-gray-50 rounded-lg p-3 text-center col-span-2">
                <p className="text-[10px] text-gray-500 uppercase tracking-wider">Teacher</p>
                <p className="text-sm font-medium text-gray-800 mt-0.5">{teacherName}</p>
              </div>
            )}
          </div>

          {/* Description*/}
          {exam.description && (
            <div className="bg-gray-50 rounded-lg p-3">
              <p className="text-[10px] text-gray-500 uppercase tracking-wider mb-1">Description</p>
              <p className="text-sm text-gray-700">{exam.description}</p>
            </div>
          )}

          {/* Results Section*/}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Award size={16} className="text-gray-400" />
              <p className="text-sm font-semibold text-gray-800">Results</p>
              {hasResult && studentName && (
                <span className="text-xs text-gray-400 ml-auto">
                  {studentName}
                </span>
              )}
            </div>

            {hasResult ? (
              <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-xl p-5 space-y-4">
                {/* Marks*/}
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">Marks Obtained</span>
                  <span className="text-xl font-bold text-gray-900">
                    {result.marks_obtained}
                    {exam.total_marks && <span className="text-sm font-normal text-gray-400"> / {exam.total_marks}</span>}
                  </span>
                </div>

                {/* Percentage*/}
                {percentage !== null && (
                  <>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">Percentage</span>
                      <div className="flex items-center gap-2">
                        <PerformanceIcon className={`h-5 w-5 ${
                          percentage >= 80 ? "text-emerald-600" :
                          percentage >= 60 ? "text-amber-600" :
                          "text-rose-600"
                        }`} />
                        <span className={`text-xl font-bold ${
                          percentage >= 80 ? "text-emerald-600" :
                          percentage >= 60 ? "text-amber-600" :
                          "text-rose-600"
                        }`}>
                          {percentage}%
                        </span>
                      </div>
                    </div>

                    {/* Progress Bar*/}
                    <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
                      <div
                        className={`h-2.5 rounded-full transition-all ${
                          percentage >= 80 ? "bg-emerald-500" :
                          percentage >= 60 ? "bg-amber-500" :
                          "bg-rose-500"
                        }`}
                        ref={styleRef({ width: `${Math.min(percentage, 100)}%` })}
                      />
                    </div>

                    {/* Grade & GPA*/}
                    <div className="flex items-center justify-between pt-3 border-t border-gray-200">
                      <span className="text-sm text-gray-500">Grade</span>
                      <div className="text-right">
                        <span className={`text-2xl font-bold ${
                          grade === 'A' ? 'text-emerald-600' :
                          grade === 'B' ? 'text-blue-600' :
                          grade === 'C' ? 'text-amber-600' :
                          grade === 'D' ? 'text-orange-600' :
                          'text-rose-600'
                        }`}>
                          {grade || "N/A"}
                        </span>
                        {gpa && (
                          <span className="text-sm font-normal text-gray-500 ml-2">
                            GPA: {parseFloat(gpa).toFixed(2)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Result ID*/}
                    <div className="flex items-center justify-between pt-2 border-t border-gray-100 text-xs text-gray-400">
                      <span className="flex items-center gap-1">
                        <Hash size={12} />
                        Result ID: #{result.id}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {formatDateFull(result.created_at)}
                      </span>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="bg-gray-50 rounded-xl p-8 text-center">
                <ClockIcon size={36} className="text-gray-300 mx-auto" />
                <p className="text-sm font-medium text-gray-600 mt-3">Results not yet available</p>
                <p className="text-xs text-gray-400 mt-1">Check back after the exam is completed and graded</p>
              </div>
            )}
          </div>
        </div>

        {/* Footer*/}
        <div className="sticky bottom-0 flex justify-end gap-3 px-6 py-4 border-t border-gray-100 bg-gray-50/50 rounded-b-2xl">
          {hasResult && (
            <button
              onClick={onPrint}
              className="flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-purple-700 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
            >
              <Printer size={16} />
              Print Results
            </button>
          )}
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ExamDetailsModal;
