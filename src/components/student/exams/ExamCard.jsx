/**
 * Exam card view.
 */

import { motion } from "framer-motion";
import { Calendar, Award, Eye, GraduationCap, User, CalendarDays, Clock as ClockIcon, Layers } from "lucide-react";
import { getSubjectName, getClassName, getTeacherName, getStudentName, getExamStatus, getPerformanceIcon, getDaysUntil } from "./utils";

// ─── Exam Card

/**
 * Renders the exam card component.
 */
const ExamCard = ({ exam, result, gradeScale, onViewDetails }) => {
  const status = getExamStatus(exam);
  const StatusIcon = status.icon;
  const subjectName = getSubjectName(exam);
  const className = getClassName(exam);
  const teacherName = getTeacherName(exam);
  const studentName = getStudentName(result);
  
  const hasResult = result && result.marks_obtained !== null && result.marks_obtained !== undefined;
  const percentage = hasResult ? parseFloat(result.percentage || ((result.marks_obtained / exam.total_marks) * 100).toFixed(1)) : null;
  const grade = hasResult ? result.grade : null;
  const gpa = hasResult ? result.gpa : null;
  
  /**
   * Helper that handles format date.
   */
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      const date = new Date(dateString);
      if (isNaN(date.getTime())) return "N/A";
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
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

  const PerformanceIcon = getPerformanceIcon(percentage);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
      className="group relative overflow-hidden rounded-xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:border-purple-200 hover:shadow-lg"
    >
      <div className={`absolute left-0 top-0 h-full w-1 transition-colors duration-300 ${
        status.label === 'Completed' ? 'bg-emerald-400' :
        status.label === 'Today' ? 'bg-blue-400' :
        'bg-amber-400'
      }`} />

      <div className="p-5 pl-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Left: Exam Info*/}
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <h4 className="text-base font-semibold text-gray-900 truncate">
                {exam.name}
              </h4>
              {exam.exam_type && (
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${getExamTypeColor(exam.exam_type)}`}>
                  {exam.exam_type}
                </span>
              )}
              <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${status.color}`}>
                <StatusIcon className="h-3 w-3" />
                {status.label}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500">
              <span className="flex items-center gap-1.5">
                <GraduationCap size={13} className="text-gray-400" />
                {subjectName}
              </span>
              {className && (
                <span className="flex items-center gap-1.5">
                  <Layers size={13} className="text-gray-400" />
                  {className}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <Calendar size={13} className="text-gray-400" />
                {formatDate(exam.date)}
              </span>
              {exam.total_marks && (
                <span className="flex items-center gap-1.5">
                  <Award size={13} className="text-gray-400" />
                  <span className="font-medium text-gray-700">{exam.total_marks}</span>
                  <span className="text-gray-400">marks</span>
                </span>
              )}
              {teacherName && (
                <span className="flex items-center gap-1.5">
                  <User size={13} className="text-gray-400" />
                  {teacherName}
                </span>
              )}
              {studentName && (
                <span className="flex items-center gap-1.5 text-gray-400">
                  <span className="text-[10px]">for</span>
                  <User size={11} />
                  {studentName}
                </span>
              )}
            </div>
          </div>

          {/* Right: Results & Actions*/}
          <div className="flex items-center gap-3 flex-wrap shrink-0">
            {hasResult ? (
              <div className="flex items-center gap-3 px-4 py-2 bg-gray-50 rounded-lg min-w-[140px]">
                <PerformanceIcon />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-900">
                      {result.marks_obtained}
                      {exam.total_marks && <span className="text-xs text-gray-400">/{exam.total_marks}</span>}
                    </span>
                    {percentage !== null && (
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        percentage >= 80 ? "bg-emerald-100 text-emerald-700" :
                        percentage >= 60 ? "bg-amber-100 text-amber-700" :
                        "bg-rose-100 text-rose-700"
                      }`}>
                        {percentage}%
                      </span>
                    )}
                  </div>
                  {grade && (
                    <div className="text-xs font-medium">
                      Grade: <span className="text-emerald-600">{grade}</span>
                      {gpa && <span className="text-gray-400 ml-1">(GPA: {parseFloat(gpa).toFixed(2)})</span>}
                    </div>
                  )}
                </div>
              </div>
            ) : status.label === "Completed" ? (
              <div className="flex items-center gap-2 px-3 py-2 bg-gray-50 rounded-lg">
                <ClockIcon size={14} className="text-gray-400" />
                <span className="text-xs text-gray-500">Results pending</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-3 py-2 bg-blue-50 rounded-lg">
                <CalendarDays size={14} className="text-blue-600" />
                <span className="text-xs text-blue-600 font-medium">
                  {status.label === "Today" ? "Today" : getDaysUntil(exam.date)}
                </span>
              </div>
            )}

            <button
              onClick={() => onViewDetails(exam)}
              className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
              title="View Details"
            >
              <Eye size={18} />
            </button>
          </div>
        </div>

        {/* Progress bar for results*/}
        {hasResult && percentage !== null && (
          <div className="mt-3">
            <div className="w-full bg-gray-100 rounded-full h-1.5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.min(percentage, 100)}%` }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={`h-full rounded-full ${
                  percentage >= 80 ? "bg-emerald-500" :
                  percentage >= 60 ? "bg-amber-500" :
                  "bg-rose-500"
                }`}
              />
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default ExamCard;
