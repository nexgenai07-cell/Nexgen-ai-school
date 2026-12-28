/**
 * Student answers tab view.
 */

import { EmptyState } from "@/components/shared/ListState";
import { useMemo } from "react";
import { Search, Trash2, Eye, AlertCircle, Loader2, PenTool } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Pagination from "@/components/admin/common/TablePagination";

// 4. Student Answers Tab
const StudentAnswersTab = ({
  studentAnswers, loading, error, errorMessage,
  searchTerm, setSearchTerm,
  currentPage, setCurrentPage,
  pageSize, openDetail, setDeletingItem,
  getStudentName, getExamName, getQuestionText
}) => {
  const stats = useMemo(() => {
    const total = studentAnswers.length;
    const correct = studentAnswers.filter(a => a.is_correct).length;
    const incorrect = studentAnswers.filter(a => a.is_correct === false).length;
    const totalMarks = studentAnswers.reduce((sum, a) => sum + (Number(a.marks_awarded) || 0), 0);
    return { total, correct, incorrect, totalMarks };
  }, [studentAnswers]);

  const filteredAnswers = useMemo(() => {
    return studentAnswers.filter(a => {
      if (!searchTerm) return true;
      const search = searchTerm.toLowerCase();
      return getStudentName(a).toLowerCase().includes(search) ||
             getExamName(a).toLowerCase().includes(search) ||
             (a.answer_text || "").toLowerCase().includes(search);
    });
  }, [studentAnswers, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredAnswers.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = filteredAnswers.slice(startIndex, startIndex + pageSize);

  return (
    <>
      {error && (
        <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Error loading student answers</p>
            <p className="text-amber-600">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Stats*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-blue-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Answers</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
          <p className="text-xs text-gray-400 mt-1">All submissions</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-green-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Correct</p>
          <p className="text-2xl font-bold text-green-600">{stats.correct}</p>
          <p className="text-xs text-gray-400 mt-1">Correct answers</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-red-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Incorrect</p>
          <p className="text-2xl font-bold text-red-600">{stats.incorrect}</p>
          <p className="text-xs text-gray-400 mt-1">Wrong answers</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-purple-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Marks</p>
          <p className="text-2xl font-bold text-purple-600">{stats.totalMarks}</p>
          <p className="text-xs text-gray-400 mt-1">Awarded</p>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden shadow-sm border border-gray-100">
        <div className="p-4 sm:p-6 border-b border-gray-100 bg-gray-50/60">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by student, exam, or answer..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
          ) : pageItems.length === 0 ? (
            <EmptyState icon={PenTool} title="No student answers found" description="Answers will appear here once students submit" />
          ) : (
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Student</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Exam</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Answer</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Marks</th>
                  <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pageItems.map((answer) => (
                  <tr
                    key={answer.id}
                    className="hover:bg-blue-50/30 transition-colors group cursor-pointer"
                    onClick={() => openDetail(answer)}
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                          {getStudentName(answer).charAt(0).toUpperCase() || "S"}
                        </div>
                        <span className="text-sm font-medium text-gray-800">{getStudentName(answer)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-sm text-gray-600">{getExamName(answer)}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-sm text-gray-600 truncate max-w-xs">
                        {answer.answer_text || answer.selected_option || "—"}
                      </p>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge className={answer.is_correct ? "bg-green-100 text-green-700 border-green-200 text-xs px-2.5 py-1" : "bg-red-100 text-red-700 border-red-200 text-xs px-2.5 py-1"}>
                        {answer.is_correct ? "Correct" : "Incorrect"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-semibold text-gray-800">{answer.marks_awarded || 0}</span>
                    </td>
                    <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openDetail(answer)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="View details">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeletingItem(answer)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors" title="Delete answer">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {studentAnswers.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            startIndex={startIndex}
            itemsShown={pageItems.length}
            totalItems={filteredAnswers.length}
            onPageChange={setCurrentPage}
          />
        )}
      </Card>
    </>
  );
};

export default StudentAnswersTab;
