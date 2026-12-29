/**
 * Exam detail modal view.
 */

import { confirmDialog } from "@/utils/confirmDialog";
import { motion } from "framer-motion";
import { BookMarked, Plus, Edit, Trash2, X, FileQuestion, Users, Calendar, Award, ClipboardList } from "lucide-react";
import { formatDate, getExamStatus, getStatusBadge } from "./utils";

// ─── Exam Detail Modal

/**
 * Renders the exam detail modal component.
 */
const ExamDetailModal = ({ isOpen, exam, onClose, onEdit, onDelete, onAddQuestion, loading }) => {
  if (!isOpen || !exam) return null;

  const examStatus = getExamStatus(exam);
  
  //  Use API fields: class_name, subject_name, teacher_name
  const className = exam.class_name || exam.class_obj?.name || "—";
  const subjectName = exam.subject_name || exam.subject?.name || "—";
  const teacherName = exam.teacher_name || exam.teacher?.name || null;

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
                <p className="text-xs text-white/80">Exam Details</p>
                <h3 className="text-base sm:text-lg font-bold">{exam.name}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {getStatusBadge(examStatus)}
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">Class</p>
                <p className="text-sm font-medium text-gray-800">{className}</p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">Subject</p>
                <p className="text-sm font-medium text-gray-800">{subjectName}</p>
              </div>
            </div>

            {teacherName && (
              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Teacher</p>
                  <p className="text-sm text-gray-800">{teacherName}</p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Date</p>
                <p className="text-sm text-gray-800">{formatDate(exam.date)}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Award className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Total Marks</p>
                <p className="text-sm text-gray-800">{exam.total_marks || "—"}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ClipboardList className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Exam Type</p>
                <p className="text-sm text-gray-800 capitalize">{exam.exam_type || "—"}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileQuestion className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Questions</p>
                <p className="text-sm text-gray-800">{exam.questions_count || exam.question_count || 0}</p>
              </div>
            </div>

            {exam.description && (
              <div>
                <p className="text-xs text-gray-500 mb-1">Description</p>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm leading-relaxed">
                  {exam.description}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex flex-col sm:flex-row gap-2 sm:gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto"
          >
            Close
          </button>
          <button
            onClick={() => { onEdit(exam); onClose(); }}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-colors w-full sm:w-auto"
          >
            <Edit className="w-4 h-4 inline mr-1" />
            Edit Exam
          </button>
          <button
            onClick={() => onAddQuestion(exam)}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors w-full sm:w-auto"
          >
            <Plus className="w-4 h-4 inline mr-1" />
            Add Question
          </button>
          <button
            onClick={async () => { if (await confirmDialog("Delete this exam?")) onDelete(exam.id); onClose(); }}
            className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors w-full sm:w-auto"
          >
            <Trash2 className="w-4 h-4 inline mr-1" />
            Delete
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ExamDetailModal;
