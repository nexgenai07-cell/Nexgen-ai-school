/**
 * Grade submissions drawer view.
 */

import { EmptyState } from "@/components/shared/ListState";
import { useState, useEffect } from "react";
import { toast } from "react-hot-toast";
import { Download, FileText, Users, X, Save, Send, Loader2 } from "lucide-react";
import { formatDate, getSubmissionStatusBadge } from "./utils";

// ─── Grade Submissions Drawer

/**
 * Renders the grade submissions drawer component.
 */
const GradeSubmissionsDrawer = ({ isOpen, onClose, assignment, submissions, onGrade, loading, totalMarks }) => {
  const [grades, setGrades] = useState({});
  const [feedback, setFeedback] = useState({});

  useEffect(() => {
    if (submissions) {
      const initialGrades = {};
      const initialFeedback = {};
      submissions.forEach(sub => {
        initialGrades[sub.id] = sub.marks_obtained || "";
        initialFeedback[sub.id] = sub.feedback || "";
      });
      setGrades(initialGrades);
      setFeedback(initialFeedback);
    }
  }, [submissions]);

  if (!isOpen || !assignment) return null;

  /**
   * Event handler for grade change.
   */
  const handleGradeChange = (submissionId, value) => {
    setGrades({ ...grades, [submissionId]: value });
  };

  /**
   * Event handler for feedback change.
   */
  const handleFeedbackChange = (submissionId, value) => {
    setFeedback({ ...feedback, [submissionId]: value });
  };

  /**
   * Event handler for submit grade.
   */
  const handleSubmitGrade = (submissionId) => {
    const marks = parseFloat(grades[submissionId]);
    if (isNaN(marks) || marks < 0 || marks > totalMarks) {
      toast.error(`Marks must be between 0 and ${totalMarks}`);
      return;
    }
    onGrade({
      submissionId,
      marks_obtained: marks,
      feedback: feedback[submissionId] || "",
    });
  };

  /**
   * Event handler for submit all.
   */
  const handleSubmitAll = () => {
    const entries = Object.entries(grades).filter(([_, value]) => value !== "" && value !== undefined);
    if (entries.length === 0) {
      toast.error("No grades to save");
      return;
    }
    const hasInvalidMarks = entries.some(([, value]) => !(Number(value) >= 0 && Number(value) <= totalMarks));
    if (hasInvalidMarks) {
      toast.error(`Marks must be between 0 and ${totalMarks}`);
      return;
    }

    entries.forEach(([id, marks]) => {
      const marksNum = parseFloat(marks);
      if (!isNaN(marksNum) && marksNum >= 0 && marksNum <= totalMarks) {
        onGrade({
          submissionId: id,
          marks_obtained: marksNum,
          feedback: feedback[id] || "",
        });
      }
    });
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-[95%] sm:max-w-md bg-white shadow-2xl animate-in slide-in-from-right duration-300 overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 flex items-center gap-2">
            <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />
            Grade Submissions
          </h3>
          <button onClick={onClose} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div>
            <h4 className="text-sm font-medium text-gray-800">{assignment.title}</h4>
            <p className="text-xs text-gray-500">Total Marks: {totalMarks}</p>
            <p className="text-xs text-gray-500">Due Date: {formatDate(assignment.due_date)}</p>
            <p className="text-xs text-gray-500">Submissions: {submissions.length}</p>
          </div>

          {submissions.length === 0 ? (
            <EmptyState icon={Users} title="No submissions yet" />
          ) : (
            <div className="space-y-4 max-h-[60vh] overflow-y-auto">
              {submissions.map((sub) => (
                <div key={sub.id} className="bg-gray-50 rounded-lg p-3 border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold text-xs">
                        {sub.student_name?.charAt(0) || sub.student?.name?.charAt(0) || "S"}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">{sub.student_name || sub.student?.name || "Student"}</p>
                        {getSubmissionStatusBadge(sub.status)}
                      </div>
                    </div>
                    {sub.file && (
                      <button className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] text-gray-500 mb-0.5">Marks</label>
                      <input
                        type="number"
                        min="0"
                        max={totalMarks}
                        value={grades[sub.id] || ""}
                        onChange={(e) => handleGradeChange(sub.id, e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Marks"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] text-gray-500 mb-0.5">Feedback</label>
                      <input
                        type="text"
                        value={feedback[sub.id] || ""}
                        onChange={(e) => handleFeedbackChange(sub.id, e.target.value)}
                        className="w-full px-2 py-1 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        placeholder="Feedback"
                      />
                    </div>
                  </div>

                  <div className="mt-2 flex justify-end">
                    <button
                      onClick={() => handleSubmitGrade(sub.id)}
                      disabled={grades[sub.id] === "" || grades[sub.id] === undefined}
                      className="px-3 py-1 text-xs font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Save className="w-3 h-3 inline mr-1" />
                      Save
                    </button>
                  </div>
                </div>
              ))}

              <button
                onClick={handleSubmitAll}
                disabled={loading}
                className="w-full px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Save All Grades
                  </>
                )}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default GradeSubmissionsDrawer;
