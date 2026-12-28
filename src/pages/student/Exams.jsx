// src/modules/student/pages/Exams.jsx

/**
 * ============================================
 * STUDENT EXAMS - COMPLETE WITH RESULTS
 * ============================================
 * 
 * Features:
 * - View all exams with status (Upcoming/Today/Completed)
 * - View results with marks, percentage, grade, GPA
 * - Search exams by name, subject, teacher
 * - Filter by status (all/upcoming/today/completed)
 * - Filter by exam type (term/annual/midterm/quiz/test)
 * - Sort by date, name, marks
 * - Detailed exam view with full results
 * - Print results
 * - Real-time progress bars
 * - Premium UI/UX
 * 
 * API Endpoints:
 * - GET /api/exams/exams/ - List exams
 * - GET /api/exams/results/ - List results
 * - GET /api/exams/grade-scale/ - List grade scale
 * 
 * USAGE OF NEW API FIELDS:
 * - class_name, subject_name, teacher_name (exams)
 * - student_name, exam_name (results)
 * - grade, percentage, gpa (results)
 * ============================================
 */

import Pagination from "@/components/shared/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { useDebounce } from "@/hooks/useDebounce";
import { LoadingState } from "@/components/shared/ListState";
import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import PageHeader from "@/components/layouts/PageHeader";
import {
  fetchExams,
  fetchResults,
  fetchGradeScale,
} from "@/store/student/studentThunks";
import { selectStudentExams, selectStudentResults, selectStudentGradeScale, selectStudentLoading } from "@/store/student/studentSlice";
import { BookOpen, Calendar, Clock, CheckCircle, RefreshCw, Award, Search, Filter, ChevronDown, ChevronUp, X, Trophy, BarChart3 } from "lucide-react";
import { getSubjectName, getClassName, getTeacherName, getExamStatus } from "@/components/student/exams/utils";
import Toast from "@/components/student/exams/Toast";
import StatCard from "@/components/student/exams/StatCard";
import ExamCard from "@/components/student/exams/ExamCard";
import ExamDetailsModal from "@/components/student/exams/ExamDetailsModal";
import EmptyState from "@/components/student/exams/EmptyState";


// ─── Main Component ────────────────────────────────────────────────────

function Exams() {
  const dispatch = useDispatch();
  const exams = useSelector(selectStudentExams);
  const results = useSelector(selectStudentResults);
  const gradeScale = useSelector(selectStudentGradeScale);
  const loading = useSelector(selectStudentLoading);

  const [selectedExam, setSelectedExam] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [sortOrder, setSortOrder] = useState("asc");
  const [showFilters, setShowFilters] = useState(false);
  const [toast, setToast] = useState(null);

  // ─── Load Data ──────────────────────────────────────────────────────
  useEffect(() => {
    loadData();
  }, [dispatch]);

  const loadData = async () => {
    try {
      await Promise.all([
        dispatch(fetchExams()).unwrap(),
        dispatch(fetchResults()).unwrap(),
        dispatch(fetchGradeScale()).unwrap(),
      ]);
    } catch (err) {
      console.error("Error loading exams data:", err);
      setToast({ message: "Failed to load exams data", type: "error" });
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData();
    setIsRefreshing(false);
    setToast({ message: "Exams refreshed", type: "info" });
  };

  // ─── Stats ──────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const total = exams?.length || 0;
    const completed = exams?.filter((e) => getExamStatus(e).label === "Completed").length || 0;
    const upcoming = exams?.filter((e) => getExamStatus(e).label === "Upcoming").length || 0;
    const today = exams?.filter((e) => getExamStatus(e).label === "Today").length || 0;
    const withResults = results?.length || 0;
    const avgScore = results?.length > 0 
      ? Math.round(results.reduce((sum, r) => sum + (parseFloat(r.marks_obtained) || 0), 0) / results.length)
      : 0;
    return { total, completed, upcoming, today, withResults, avgScore };
  }, [exams, results]);

  // ─── Get Result for Exam ──────────────────────────────────────────
  const getResultForExam = (examId) => {
    if (!examId) return null;
    const result = results?.find((r) => r.exam === examId);
    return result || null;
  };

  // ─── Filter & Sort ─────────────────────────────────────────────────
  const filteredExams = useMemo(() => {
    if (!exams || exams.length === 0) return [];
    
    let filtered = exams.filter((exam) => {
      const status = getExamStatus(exam).label.toLowerCase();
      const matchesStatus = filterStatus === "all" || status === filterStatus;
      const matchesType = filterType === "all" || exam.exam_type?.toLowerCase() === filterType;
      const matchesSearch = debouncedSearchTerm === "" || 
        exam.name?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        getSubjectName(exam).toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        getClassName(exam)?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        getTeacherName(exam)?.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      return matchesStatus && matchesType && matchesSearch;
    });

    // Sort
    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case "date":
          comparison = new Date(a.date) - new Date(b.date);
          break;
        case "name":
          comparison = (a.name || "").localeCompare(b.name || "");
          break;
        case "marks":
          const aResult = getResultForExam(a.id);
          const bResult = getResultForExam(b.id);
          comparison = (parseFloat(aResult?.marks_obtained) || 0) - (parseFloat(bResult?.marks_obtained) || 0);
          break;
        default:
          comparison = 0;
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return filtered;
  }, [exams, filterStatus, filterType, debouncedSearchTerm, sortBy, sortOrder]);
  const examsPages = usePagination(filteredExams);

  // ─── Type Options ──────────────────────────────────────────────────
  const examTypes = useMemo(() => {
    const types = new Set();
    exams?.forEach(e => {
      if (e.exam_type) types.add(e.exam_type.toLowerCase());
    });
    return Array.from(types);
  }, [exams]);

  // ─── Handlers ──────────────────────────────────────────────────────
  const handleViewDetails = (exam) => {
    setSelectedExam(exam);
    setShowDetailsModal(true);
  };

  const handlePrint = () => {
    window.print();
  };

  const clearFilters = () => {
    setSearchTerm("");
    setFilterStatus("all");
    setFilterType("all");
    setSortBy("date");
    setSortOrder("asc");
    setShowFilters(false);
  };

  // ─── Loading ────────────────────────────────────────────────────────
  if (loading && !exams?.length) {
    return (
      <LoadingState label="Loading exams..." />
    );
  }

  // ─── Render ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <AnimatePresence>
          {toast && <Toast {...toast} onClose={() => setToast(null)} />}
        </AnimatePresence>

        {/* ─── Page Header ────────────────────────────────────────────── */}
        <PageHeader
          title="Exams"
          subtitle="View your exam schedule and results"
          breadcrumbs={["Student", "Exams"]}
          bgColor="bg-purple-50"
          actions={
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-purple-700 bg-white/80 rounded-lg hover:bg-white transition-all disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          }
        />

        <div className="mt-6" />

        {/* ─── Stats ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          <StatCard label="Total Exams" value={stats.total} icon={BookOpen} color="purple" delay={0.05} />
          <StatCard label="Completed" value={stats.completed} icon={CheckCircle} color="emerald" delay={0.1} />
          <StatCard label="Upcoming" value={stats.upcoming} icon={Calendar} color="amber" delay={0.15} />
          <StatCard label="Today" value={stats.today} icon={Clock} color="blue" delay={0.2} />
          <StatCard label="Results" value={stats.withResults} icon={Award} color="indigo" delay={0.25} />
          <StatCard 
            label="Avg Score" 
            value={stats.avgScore > 0 ? `${stats.avgScore}%` : "—"} 
            icon={BarChart3} 
            color="rose" 
            delay={0.3} 
          />
        </div>

        {/* ─── Results Summary Banner ────────────────────────────────── */}
        {stats.withResults > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-4 border border-emerald-100 mb-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <Trophy className="h-5 w-5 text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">Results Available</p>
                  <p className="text-xs text-gray-500">
                    {stats.withResults} exam result{stats.withResults > 1 ? "s" : ""} available
                    {stats.avgScore > 0 && ` • Average score: ${stats.avgScore}%`}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-emerald-200 text-emerald-800 text-xs font-medium rounded-full">
                  {stats.avgScore > 0 ? `${stats.avgScore}% Avg` : "No scores yet"}
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* ─── Filters ────────────────────────────────────────────────── */}
        <div className="bg-white rounded-xl border border-gray-100 p-4 mb-6 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search exams by name, subject, or teacher..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Filter Toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                showFilters || filterStatus !== "all" || filterType !== "all"
                  ? "bg-purple-50 text-purple-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Filter size={16} />
              Filters
              {(filterStatus !== "all" || filterType !== "all") && (
                <span className="h-5 w-5 rounded-full bg-purple-600 text-white text-xs flex items-center justify-center">
                  {(filterStatus !== "all" ? 1 : 0) + (filterType !== "all" ? 1 : 0)}
                </span>
              )}
              <ChevronDown size={16} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Expanded Filters */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Status</label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {["all", "upcoming", "today", "completed"].map((status) => (
                        <button
                          key={status}
                          onClick={() => { setFilterStatus(status); setShowFilters(false); }}
                          className={`px-3 py-1.5 text-xs rounded-lg capitalize transition-all ${
                            filterStatus === status
                              ? "bg-purple-50 text-purple-700 font-medium border border-purple-200"
                              : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          {status}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Type</label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      <button
                        onClick={() => { setFilterType("all"); setShowFilters(false); }}
                        className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                          filterType === "all"
                            ? "bg-purple-50 text-purple-700 font-medium border border-purple-200"
                            : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        All
                      </button>
                      {examTypes.map((type) => (
                        <button
                          key={type}
                          onClick={() => { setFilterType(type); setShowFilters(false); }}
                          className={`px-3 py-1.5 text-xs rounded-lg capitalize transition-all ${
                            filterType === type
                              ? "bg-purple-50 text-purple-700 font-medium border border-purple-200"
                              : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Sort By</label>
                    <div className="mt-2 flex items-center gap-2">
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value)}
                        className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                      >
                        <option value="date">Date</option>
                        <option value="name">Name</option>
                        <option value="marks">Marks</option>
                      </select>
                      <button
                        onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                        className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all"
                      >
                        {sortOrder === "asc" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                      </button>
                    </div>
                  </div>
                </div>
                {(searchTerm || filterStatus !== "all" || filterType !== "all") && (
                  <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
                    <button
                      onClick={clearFilters}
                      className="text-sm text-gray-500 hover:text-gray-700"
                    >
                      Clear all filters
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* ─── Results Count ──────────────────────────────────────────── */}
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-gray-500">
            {filteredExams.length} exam{filteredExams.length !== 1 ? 's' : ''}
            {searchTerm && ` matching "${searchTerm}"`}
          </p>
        </div>

        {/* ─── Exams List ────────────────────────────────────────────── */}
        {filteredExams.length === 0 ? (
          <EmptyState
            icon={BookOpen}
            title="No exams found"
            description={
              searchTerm || filterStatus !== "all" || filterType !== "all"
                ? "No exams match your filters. Try adjusting your search."
                : "There are no exams scheduled at the moment. Check back later."
            }
            action={(searchTerm || filterStatus !== "all" || filterType !== "all") ? { 
              label: "Clear Filters", 
              onClick: clearFilters 
            } : undefined}
          />
        ) : (
          <>
<div className="space-y-3">
            {examsPages.pageItems.map((exam) => (
              <ExamCard
                key={exam.id}
                exam={exam}
                result={getResultForExam(exam.id)}
                gradeScale={gradeScale}
                onViewDetails={handleViewDetails}
              />
            ))}
          </div>
<Pagination {...examsPages} />
</>
        )}

        {/* ─── Footer ────────────────────────────────────────────────── */}
        <div className="mt-8 pt-4 border-t border-gray-200 text-center text-xs text-gray-400">
          <p>© 2024 Smart School Management System • Exams Module</p>
        </div>

        {/* ─── Details Modal ───────────────────────────────────────────── */}
        <AnimatePresence>
          {showDetailsModal && selectedExam && (
            <ExamDetailsModal
              exam={selectedExam}
              result={getResultForExam(selectedExam.id)}
              gradeScale={gradeScale}
              onClose={() => { setShowDetailsModal(false); setSelectedExam(null); }}
              onPrint={handlePrint}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default Exams;