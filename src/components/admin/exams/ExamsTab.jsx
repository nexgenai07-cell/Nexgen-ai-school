import { EmptyState } from "@/components/shared/ListState";
import { useMemo } from "react";
import { Search, Edit, Trash2, Calendar, Eye, X, AlertCircle, Loader2, GraduationCap, User, ChevronDown, Filter } from "lucide-react";
import Button from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import Pagination from "@/components/admin/common/TablePagination";
import { STATUS_STYLES, STATUS_ICONS, STATUS_LABELS, EXAM_TYPES } from "./constants";
import { formatDate } from "./utils";

// ============= TAB COMPONENTS =============

// 1. Exams Tab
const ExamsTab = ({
  exams, loading, error, errorMessage,
  searchTerm, setSearchTerm,
  currentPage, setCurrentPage,
  filterStatus, setFilterStatus,
  filterType, setFilterType,
  showFilters, setShowFilters,
  hasActiveFilters, clearFilters,
  pageSize, openAddExam, openEditExam, openDetail, setDeletingItem,
  getSubjectName, getClassName, getTeacherName,
  fetchExams
}) => {
  const stats = useMemo(() => {
    const total = exams.length;
    const upcoming = exams.filter(e => e.status === "upcoming").length;
    const active = exams.filter(e => e.status === "active").length;
    const completed = exams.filter(e => e.status === "completed").length;
    const cancelled = exams.filter(e => e.status === "cancelled").length;
    return { total, upcoming, active, completed, cancelled };
  }, [exams]);

  const filteredExams = useMemo(() => {
    return exams.filter(exam => {
      if (filterStatus !== "all" && exam.status !== filterStatus) return false;
      if (filterType !== "all" && exam.exam_type !== filterType) return false;
      if (!searchTerm) return true;
      const search = searchTerm.toLowerCase();
      return (exam.name || "").toLowerCase().includes(search) ||
             getSubjectName(exam).toLowerCase().includes(search) ||
             getClassName(exam).toLowerCase().includes(search);
    });
  }, [exams, searchTerm, filterStatus, filterType]);

  const totalPages = Math.max(1, Math.ceil(filteredExams.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = filteredExams.slice(startIndex, startIndex + pageSize);

  return (
    <>
      {error && (
        <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium">Error loading exams</p>
            <p className="text-amber-600">{errorMessage}</p>
          </div>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        <Card className="p-4 border-l-4 border-l-blue-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total</p>
          <p className="text-2xl font-bold text-gray-800">{stats.total}</p>
          <p className="text-xs text-gray-400 mt-1">All exams</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-blue-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Upcoming</p>
          <p className="text-2xl font-bold text-blue-600">{stats.upcoming}</p>
          <p className="text-xs text-gray-400 mt-1">Scheduled</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-green-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Active</p>
          <p className="text-2xl font-bold text-green-600">{stats.active}</p>
          <p className="text-xs text-gray-400 mt-1">In progress</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-gray-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Completed</p>
          <p className="text-2xl font-bold text-gray-600">{stats.completed}</p>
          <p className="text-xs text-gray-400 mt-1">Finished</p>
        </Card>
        <Card className="p-4 border-l-4 border-l-red-500">
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Cancelled</p>
          <p className="text-2xl font-bold text-red-600">{stats.cancelled}</p>
          <p className="text-xs text-gray-400 mt-1">Not held</p>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden shadow-sm border border-gray-100">
        {/* Filters */}
        <div className="p-4 sm:p-6 border-b border-gray-100 bg-gray-50/60">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name, subject, class, or type..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <select
                value={filterStatus}
                onChange={(e) => {
                  setFilterStatus(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
              >
                <option value="all">All Statuses</option>
                <option value="upcoming">Upcoming</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
              <select
                value={filterType}
                onChange={(e) => {
                  setFilterType(e.target.value);
                  setCurrentPage(1);
                }}
                className="px-4 py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-sm"
              >
                <option value="all">All Types</option>
                <option value="midterm">Midterm</option>
                <option value="final">Final</option>
                <option value="quiz">Quiz</option>
                <option value="practical">Practical</option>
                <option value="assignment">Assignment</option>
                <option value="annual">Annual</option>
              </select>
              <Button
                variant="outline"
                className="border-gray-200"
                onClick={() => setShowFilters(!showFilters)}
              >
                <Filter className="w-4 h-4 mr-2" />
                Filters
                <ChevronDown className={`w-3 h-3 ml-1 transition-transform ${showFilters ? "rotate-180" : ""}`} />
              </Button>
              {hasActiveFilters && (
                <Button variant="outline" className="border-gray-200 px-3 text-gray-500" onClick={clearFilters}>
                  <X className="w-3.5 h-3.5 mr-1" />
                  Clear
                </Button>
              )}
            </div>
          </div>

          {showFilters && (
            <div className="flex flex-wrap items-end gap-4 mt-4 pt-4 border-t border-gray-200/50">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">From Date</label>
                <input
                  type="date"
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">To Date</label>
                <input
                  type="date"
                  className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <Button variant="outline" className="border-gray-200 text-sm" onClick={clearFilters}>
                Reset Dates
              </Button>
            </div>
          )}
        </div>

        <div className="overflow-x-auto">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
            </div>
          ) : pageItems.length === 0 ? (
            <EmptyState icon={Calendar} title="No exams found" description="Add an exam to get started" actionLabel="Add Exam" onAction={openAddExam} />
          ) : (
            <table className="w-full min-w-[900px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Exam Name</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Subject</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Class</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Teacher</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Type</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Date</th>
                  <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                  <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pageItems.map((exam) => {
                  const statusIcon = STATUS_ICONS[exam.status] || null;
                  const statusStyle = STATUS_STYLES[exam.status] || "bg-gray-100 text-gray-700 border-gray-200";
                  const isUpcoming = exam.status === "upcoming";

                  return (
                    <tr
                      key={exam.id}
                      className={`hover:bg-blue-50/30 transition-colors group cursor-pointer ${isUpcoming ? "bg-blue-50/10" : ""}`}
                      onClick={() => openDetail(exam)}
                    >
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                            {exam.name?.charAt(0).toUpperCase() || "E"}
                          </div>
                          <div className="min-w-0">
                            <p className="font-medium text-gray-800 text-sm truncate">{exam.name || "—"}</p>
                            {exam.total_marks && (
                              <p className="text-xs text-gray-500">{exam.total_marks} marks</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge className="bg-purple-50 text-purple-700 border-purple-200 text-xs px-2.5 py-1">
                          {getSubjectName(exam)}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <GraduationCap className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-sm text-gray-600">{getClassName(exam)}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-sm text-gray-600">{getTeacherName(exam)}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-xs px-2.5 py-1">
                          {EXAM_TYPES[exam.exam_type] || exam.exam_type || "—"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gray-400" />
                          <span className="text-sm text-gray-600">{formatDate(exam.date)}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <Badge className={`${statusStyle} text-xs flex items-center gap-1.5 px-2.5 py-1`}>
                          {statusIcon}
                          {STATUS_LABELS[exam.status] || exam.status || "Unknown"}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
                          <button onClick={() => openDetail(exam)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="View details">
                            <Eye className="w-4 h-4" />
                          </button>
                          <button onClick={() => openEditExam(exam)} className="p-2 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="Edit exam">
                            <Edit className="w-4 h-4" />
                          </button>
                          <button onClick={() => setDeletingItem(exam)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors" title="Delete exam">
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

        {exams.length > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            startIndex={startIndex}
            itemsShown={pageItems.length}
            totalItems={filteredExams.length}
            onPageChange={setCurrentPage}
          />
        )}
      </Card>
    </>
  );
};

export default ExamsTab;
