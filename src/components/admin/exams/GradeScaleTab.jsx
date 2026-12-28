/**
 * Grade scale tab view.
 */

import { EmptyState } from "@/components/shared/ListState";
import { useMemo } from "react";
import { Search, Plus, Edit, Trash2, Eye, AlertCircle, Loader2, Award, Hash } from "lucide-react";
import Button from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Pagination from "@/components/admin/common/TablePagination";
import { getGradeColor } from "./utils";

// 2. Grade Scale Tab
const GradeScaleTab = ({
  grades, loading, error, errorMessage,
  searchTerm, setSearchTerm,
  currentPage, setCurrentPage,
  pageSize, openAddGrade, openEditGrade, openDetail, setDeletingItem,
  fetchGrades
}) => {
  const stats = useMemo(() => {
    const total = grades.length;
    const avgGPA = total > 0 ? grades.reduce((sum, g) => sum + (Number(g.gpa) || 0), 0) / total : 0;
    const highestGrade = grades.reduce((max, g) => {
      const maxPct = Number(g.max_percentage) || 0;
      const currentMax = Number(max?.max_percentage) || 0;
      return maxPct > currentMax ? g : max;
    }, grades[0]);
    const lowestGrade = grades.reduce((min, g) => {
      const minPct = Number(g.min_percentage) || 0;
      const currentMin = Number(min?.min_percentage) || 0;
      return minPct < currentMin ? g : min;
    }, grades[0]);
    return { total, avgGPA, highestGrade, lowestGrade };
  }, [grades]);

  const filteredGrades = useMemo(() => {
    return grades.filter(grade => {
      if (!searchTerm) return true;
      const search = searchTerm.toLowerCase();
      return (grade.grade || "").toLowerCase().includes(search) ||
             (grade.description || "").toLowerCase().includes(search);
    });
  }, [grades, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredGrades.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = filteredGrades.slice(startIndex, startIndex + pageSize);

  return (
    <>
      {error && (
        <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Error loading grade scale</p>
            <p className="text-amber-600">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Stats*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 border-l-4 border-l-blue-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total Grades</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
          <p className="text-xs text-gray-400 mt-1">Configured</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-purple-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Average GPA</p>
          <p className="text-2xl font-bold text-purple-600">{stats.avgGPA.toFixed(1)}</p>
          <p className="text-xs text-gray-400 mt-1">Across all grades</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-green-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Highest Grade</p>
          <p className="text-2xl font-bold text-green-600">{stats.highestGrade?.grade || "—"}</p>
          <p className="text-xs text-gray-400 mt-1">
            {stats.highestGrade?.min_percentage || 0}% - {stats.highestGrade?.max_percentage || 0}%
          </p>
        </Card>
        <Card className="p-4 border-l-4 border-l-red-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Lowest Grade</p>
          <p className="text-2xl font-bold text-red-600">{stats.lowestGrade?.grade || "—"}</p>
          <p className="text-xs text-gray-400 mt-1">
            {stats.lowestGrade?.min_percentage || 0}% - {stats.lowestGrade?.max_percentage || 0}%
          </p>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden shadow-sm border border-gray-100">
        <div className="p-4 sm:p-6 border-b border-gray-100 bg-gray-50/60">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by grade or description..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
              />
            </div>
            <Button variant="primary" className="whitespace-nowrap" onClick={openAddGrade}>
              <Plus className="w-4 h-4 mr-2" />
              Add Grade
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
          ) : pageItems.length === 0 ? (
            <EmptyState icon={Award} title="No grades configured" description="Add a grade to set up the grading scale" actionLabel="Add Grade" onAction={openAddGrade} />
          ) : (
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Grade</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Min %</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Max %</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">GPA</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Description</th>
                  <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pageItems.map((grade) => {
                  const gradeStyle = getGradeColor(grade.grade);
                  return (
                    <tr
                      key={grade.id}
                      className="hover:bg-blue-50/30 transition-colors group cursor-pointer"
                      onClick={() => openDetail(grade)}
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-sm">
                            {grade.grade || "?"}
                          </div>
                          <Badge className={`${gradeStyle} text-sm font-bold px-3 py-1.5`}>
                            {grade.grade || "—"}
                          </Badge>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-sm font-semibold text-gray-800">{grade.min_percentage || 0}%</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="text-sm font-semibold text-gray-800">{grade.max_percentage || 0}%</span>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1">
                          <Hash className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-sm font-semibold text-gray-800">{Number(grade.gpa).toFixed(1)}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="text-sm text-gray-600 truncate max-w-xs">
                          {grade.description || "—"}
                        </p>
                      </td>
                      <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openDetail(grade)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="View details">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button onClick={() => openEditGrade(grade)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="Edit grade">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button onClick={() => setDeletingItem(grade)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors" title="Delete grade">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {grades.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            startIndex={startIndex}
            itemsShown={pageItems.length}
            totalItems={filteredGrades.length}
            onPageChange={setCurrentPage}
          />
        )}
      </Card>
    </>
  );
};

export default GradeScaleTab;
