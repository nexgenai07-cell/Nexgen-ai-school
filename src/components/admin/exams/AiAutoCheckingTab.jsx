/**
 * Ai auto checking tab view.
 */

import { styleRef } from "@/utils/styleRef";
import { EmptyState } from "@/components/shared/ListState";
import { useMemo } from "react";
import { Search, Trash2, Eye, AlertCircle, Loader2, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Pagination from "@/components/admin/common/TablePagination";

// 5. AI Auto Checking Tab
const AiAutoCheckingTab = ({
  aiChecks, loading, error, errorMessage,
  searchTerm, setSearchTerm,
  currentPage, setCurrentPage,
  pageSize, openDetail, setDeletingItem,
  getStudentName, getExamName
}) => {
  const stats = useMemo(() => {
    const total = aiChecks.length;
    const checkedByAI = aiChecks.filter(a => a.checked_by_ai).length;
    const reviewed = aiChecks.filter(a => a.reviewed_by_teacher).length;
    const avgScore = total > 0 ? aiChecks.reduce((sum, a) => sum + (Number(a.ai_score) || 0), 0) / total : 0;
    return { total, checkedByAI, reviewed, avgScore };
  }, [aiChecks]);

  const filteredChecks = useMemo(() => {
    return aiChecks.filter(a => {
      if (!searchTerm) return true;
      const search = searchTerm.toLowerCase();
      return getStudentName(a).toLowerCase().includes(search) ||
             getExamName(a).toLowerCase().includes(search);
    });
  }, [aiChecks, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredChecks.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = filteredChecks.slice(startIndex, startIndex + pageSize);

  return (
    <>
      {error && (
        <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Error loading AI checks</p>
            <p className="text-amber-600">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Stats*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-blue-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Checks</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
          <p className="text-xs text-gray-400 mt-1">All AI checks</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-purple-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">AI Checked</p>
          <p className="text-2xl font-bold text-purple-600">{stats.checkedByAI}</p>
          <p className="text-xs text-gray-400 mt-1">By AI system</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-green-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Reviewed</p>
          <p className="text-2xl font-bold text-green-600">{stats.reviewed}</p>
          <p className="text-xs text-gray-400 mt-1">By teacher</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-yellow-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Avg AI Score</p>
          <p className="text-2xl font-bold text-yellow-600">{stats.avgScore.toFixed(1)}%</p>
          <p className="text-xs text-gray-400 mt-1">Confidence score</p>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden shadow-sm border border-gray-100">
        <div className="p-4 sm:p-6 border-b border-gray-100 bg-gray-50/60">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by student or exam..."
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
            <EmptyState icon={Sparkles} title="No AI checks found" description="AI checks will appear here once exams are auto-checked" />
          ) : (
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Student</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Exam</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">AI Score</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Confidence</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pageItems.map((check) => (
                  <tr
                    key={check.id}
                    className="hover:bg-blue-50/30 transition-colors group cursor-pointer"
                    onClick={() => openDetail(check)}
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                          {getStudentName(check).charAt(0).toUpperCase() || "S"}
                        </div>
                        <span className="font-medium text-gray-800">{getStudentName(check)}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="text-sm text-gray-600">{getExamName(check)}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-semibold text-gray-800">{check.ai_score || 0}%</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-500 rounded-full"
                            ref={styleRef({ width: `${check.confidence_score || 0}%` })}
                          />
                        </div>
                        <span className="text-xs text-gray-500">{check.confidence_score || 0}%</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5">
                      <Badge className={check.reviewed_by_teacher ? "bg-green-100 text-green-700 border-green-200 text-xs px-2.5 py-1" : "bg-yellow-100 text-yellow-700 border-yellow-200 text-xs px-2.5 py-1"}>
                        {check.reviewed_by_teacher ? "Reviewed" : "Pending Review"}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => openDetail(check)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="View details">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button onClick={() => setDeletingItem(check)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors" title="Delete check">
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

        {aiChecks.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            startIndex={startIndex}
            itemsShown={pageItems.length}
            totalItems={filteredChecks.length}
            onPageChange={setCurrentPage}
          />
        )}
      </Card>
    </>
  );
};

export default AiAutoCheckingTab;
