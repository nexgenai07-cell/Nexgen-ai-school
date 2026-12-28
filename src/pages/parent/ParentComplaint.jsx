// src/modules/parent/pages/ParentComplaint.jsx

/**
 * ============================================
 * PARENT COMPLAINT COMPONENT
 * ============================================
 * 
 * Purpose: Parent complaint page for submitting and tracking complaints
 * Used by: Parent module routes
 * 
 * API Endpoints:
 * - GET /api/communication/messages/ - Fetch complaints (messages)
 * - POST /api/communication/messages/ - Create complaint
 * 
 * USAGE OF NEW API FIELDS:
 * - sender_name from messages (read-only)
 * - receiver_name from messages (read-only)
 * 
 * IMPORTANT: These fields are READ-ONLY - only appear in responses.
 * Do NOT send them in POST/PATCH request bodies.
 * ============================================
 */

import { useDebounce } from "@/hooks/useDebounce";
import { EmptyState } from "@/components/shared/ListState";
import { useState, useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Plus, Eye, X, AlertCircle, RefreshCw, MessageSquare } from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";

import {
  fetchParentLinks,
  fetchComplaints,
  createComplaint,
} from "@/store/parent/parentThunks";

import {
  selectParentLinks,
  selectSelectedChild,
  selectComplaints,
  selectParentLoading,
  selectParentError,
} from "@/store/parent/parentSlice";

import { setSelectedChild } from "@/store/parent/parentSlice";
import { COMPLAINT_TYPES, SEVERITY_LEVELS, ITEMS_PER_PAGE } from "@/components/parent/complaint/constants";
import { formatDate, getStatusBadge, getSeverityBadge, getTypeLabel } from "@/components/parent/complaint/utils";
import Toast from "@/components/parent/complaint/Toast";
import ChildSelector from "@/components/parent/complaint/ChildSelector";
import CreateComplaintModal from "@/components/parent/complaint/CreateComplaintModal";
import ComplaintDetailDrawer from "@/components/parent/complaint/ComplaintDetailDrawer";


// ─── Main Component ────────────────────────────────────────────────────

const ParentComplaint = () => {
  const dispatch = useDispatch();
  
  // ─── Redux State ──────────────────────────────────────────────────
  const children = useSelector(selectParentLinks);
  const selectedChild = useSelector(selectSelectedChild);
  const complaints = useSelector(selectComplaints);
  const loading = useSelector(selectParentLoading);
  const error = useSelector(selectParentError);

  // ─── Local State ──────────────────────────────────────────────────
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [filterSeverity, setFilterSeverity] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDetailDrawerOpen, setIsDetailDrawerOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [creating, setCreating] = useState(false);
  const [toast, setToast] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  // ─── Data Fetching ────────────────────────────────────────────────
  const loadData = async () => {
    try {
      await Promise.all([
        dispatch(fetchParentLinks()).unwrap(),
        dispatch(fetchComplaints()).unwrap(),
      ]);
    } catch (err) {
      console.error("Error loading complaints:", err);
      setToast({ message: "Failed to load complaints", type: "error" });
    }
  };

  useEffect(() => {
    loadData();
  }, [dispatch]);

  // ─── Stats ────────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const total = complaints?.length || 0;
    const pending = complaints?.filter(c => c.status?.toLowerCase() === "pending").length || 0;
    const inProgress = complaints?.filter(c => c.status?.toLowerCase() === "in_progress").length || 0;
    const resolved = complaints?.filter(c => c.status?.toLowerCase() === "resolved").length || 0;
    const rejected = complaints?.filter(c => c.status?.toLowerCase() === "rejected").length || 0;

    return { total, pending, inProgress, resolved, rejected };
  }, [complaints]);

  // ─── Filter Logic ─────────────────────────────────────────────────
  const filteredComplaints = useMemo(() => {
    let filtered = complaints || [];

    // Filter by selected child
    if (selectedChild) {
      filtered = filtered.filter(c => c.student === selectedChild || c.student_id === selectedChild);
    }

    // Filter by search term
    if (debouncedSearchTerm) {
      const search = debouncedSearchTerm.toLowerCase();
      filtered = filtered.filter(c =>
        c.title?.toLowerCase().includes(search) ||
        c.description?.toLowerCase().includes(search) ||
        c.type?.toLowerCase().includes(search)
      );
    }

    // Filter by status
    if (filterStatus !== "all") {
      filtered = filtered.filter(c => c.status?.toLowerCase() === filterStatus);
    }

    // Filter by type
    if (filterType !== "all") {
      filtered = filtered.filter(c => c.type?.toLowerCase() === filterType);
    }

    // Filter by severity
    if (filterSeverity !== "all") {
      filtered = filtered.filter(c => c.severity?.toLowerCase() === filterSeverity);
    }

    // Sort by date (newest first)
    filtered.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

    return filtered;
  }, [complaints, selectedChild, debouncedSearchTerm, filterStatus, filterType, filterSeverity]);

  // ─── Pagination ──────────────────────────────────────────────────
  const totalPages = Math.max(1, Math.ceil(filteredComplaints.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filteredComplaints.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // ─── Handlers ────────────────────────────────────────────────────
  const handleChildSelect = (childId) => {
    dispatch(setSelectedChild(childId));
    setCurrentPage(1);
  };

  const handleCreateComplaint = async (data) => {
    setCreating(true);
    try {
      const payload = {
        subject: data.title,
        message: data.description,
        complaint_type: data.complaint_type,
        severity: data.severity,
        student_id: data.student_id,
        against_user: data.against_user || "",
      };
      
      await dispatch(createComplaint(payload)).unwrap();
      setToast({ message: "✅ Complaint submitted successfully!", type: "success" });
      setIsCreateModalOpen(false);
      await loadData();
    } catch (error) {
      setToast({ message: error || "Failed to submit complaint", type: "error" });
    } finally {
      setCreating(false);
    }
  };

  const handleViewDetails = (complaint) => {
    setSelectedComplaint(complaint);
    setIsDetailDrawerOpen(true);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData();
    setIsRefreshing(false);
    setToast({ message: "Complaints refreshed", type: "info" });
  };

  const clearFilters = () => {
    setSearchTerm("");
    setFilterStatus("all");
    setFilterType("all");
    setFilterSeverity("all");
    setCurrentPage(1);
  };

  const hasActiveFilters = searchTerm || filterStatus !== "all" || filterType !== "all" || filterSeverity !== "all";

  // ─── Loading State ────────────────────────────────────────────────────
  if (loading && complaints.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50/50 p-4 lg:p-6">
        <PageHeader 
          title="Complaints" 
          subtitle="Submit and track your complaints"
          breadcrumbs={["Parent", "Complaints"]}
          bgColor="bg-indigo-50"
        />
        <div className="flex flex-col items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-indigo-100 border-t-indigo-600"></div>
          <p className="mt-4 text-sm text-gray-500 font-medium">Loading complaints...</p>
        </div>
      </div>
    );
  }

  // ─── Render ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50/50 p-4 lg:p-6">
      <AnimatePresence>
        {toast && (
          <Toast
            message={toast.message}
            type={toast.type}
            onClose={() => setToast(null)}
          />
        )}
      </AnimatePresence>

      {/* ─── Page Header ────────────────────────────────────────────── */}
      <PageHeader
        title="Complaints"
        subtitle="Submit and track your complaints"
        breadcrumbs={["Parent", "Complaints"]}
        bgColor="bg-indigo-50"
        actions={
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-indigo-700 bg-white/80 rounded-xl hover:bg-white transition-all disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
            >
              <Plus className="w-4 h-4" />
              New Complaint
            </button>
          </div>
        }
      />

      {/* ─── Error State ──────────────────────────────────────────────── */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 bg-gradient-to-r from-rose-50 to-red-50 text-rose-600 p-4 rounded-xl text-center border border-rose-200"
        >
          <AlertCircle className="h-8 w-8 mx-auto mb-2" />
          <p>{error}</p>
          <button
            onClick={handleRefresh}
            className="mt-2 px-4 py-2 bg-rose-600 text-white rounded-lg hover:bg-rose-700 transition-colors text-sm shadow-sm"
          >
            Try Again
          </button>
        </motion.div>
      )}

      {/* ─── Stats Cards ────────────────────────────────────────────── */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-indigo-500"
        >
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Total</p>
          <p className="text-2xl font-bold text-gray-800 mt-1">{stats.total}</p>
          <p className="text-xs text-gray-400 mt-0.5">All complaints</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-amber-500"
        >
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Pending</p>
          <p className="text-2xl font-bold text-amber-600 mt-1">{stats.pending}</p>
          <p className="text-xs text-gray-400 mt-0.5">Awaiting review</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-blue-500"
        >
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">In Progress</p>
          <p className="text-2xl font-bold text-blue-600 mt-1">{stats.inProgress}</p>
          <p className="text-xs text-gray-400 mt-0.5">Being addressed</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          whileHover={{ y: -2 }}
          className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 border-l-4 border-l-emerald-500"
        >
          <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Resolved</p>
          <p className="text-2xl font-bold text-emerald-600 mt-1">{stats.resolved}</p>
          <p className="text-xs text-gray-400 mt-0.5">Completed</p>
        </motion.div>
      </div>

      {/* ─── Filters ────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="mt-6 bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
      >
        <div className="flex flex-col gap-3">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search complaints by title or description..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-sm"
              />
            </div>
            <ChildSelector selectedChild={selectedChild} onSelect={handleChildSelect} loading={loading}>{children}</ChildSelector>
          </div>

          <div className="flex flex-wrap gap-2">
            <select
              value={filterStatus}
              onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }}
              className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="rejected">Rejected</option>
            </select>

            <select
              value={filterType}
              onChange={(e) => { setFilterType(e.target.value); setCurrentPage(1); }}
              className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
            >
              <option value="all">All Types</option>
              {COMPLAINT_TYPES.map((type) => (
                <option key={type.value} value={type.value}>{type.label}</option>
              ))}
            </select>

            <select
              value={filterSeverity}
              onChange={(e) => { setFilterSeverity(e.target.value); setCurrentPage(1); }}
              className="px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all text-sm"
            >
              <option value="all">All Severity</option>
              {SEVERITY_LEVELS.map((level) => (
                <option key={level.value} value={level.value}>{level.label}</option>
              ))}
            </select>

            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="px-4 py-2.5 text-sm font-medium text-rose-600 bg-rose-50 rounded-xl hover:bg-rose-100 transition-all"
              >
                <X className="w-4 h-4 inline mr-1" />
                Clear
              </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* ─── Complaint List ────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
      >
        {pageItems.length === 0 ? (
          <EmptyState icon={MessageSquare} title="No complaints found" description={hasActiveFilters || selectedChild ? 'Try adjusting your filters' : 'Submit a new complaint to get started'} />
        ) : (
          <>
            {/* Mobile Card View */}
            <div className="block sm:hidden">
              {pageItems.map((complaint) => (
                <div key={complaint.id} className="p-4 hover:bg-indigo-50/30 transition-colors border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-800 text-sm truncate">{complaint.title}</p>
                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-gray-100 text-gray-600">
                          {getTypeLabel(complaint.type)}
                        </span>
                        {getStatusBadge(complaint.status)}
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{formatDate(complaint.created_at)}</p>
                    </div>
                    <button
                      onClick={() => handleViewDetails(complaint)}
                      className="p-2 rounded-lg hover:bg-indigo-50 text-gray-400 hover:text-indigo-600 transition-colors ml-2"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full min-w-[800px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Title</th>
                    <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                    <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Severity</th>
                    <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Submitted</th>
                    <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {pageItems.map((complaint) => (
                    <tr key={complaint.id} className="hover:bg-indigo-50/30 transition-colors">
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center shrink-0">
                            <MessageSquare className="w-4 h-4 text-indigo-600" />
                          </div>
                          <span className="text-sm font-medium text-gray-800 truncate max-w-[200px]">
                            {complaint.title}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600">
                          {getTypeLabel(complaint.type)}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 hidden md:table-cell">
                        {getSeverityBadge(complaint.severity)}
                      </td>
                      <td className="px-4 py-3.5">
                        {getStatusBadge(complaint.status)}
                      </td>
                      <td className="px-4 py-3.5 hidden lg:table-cell">
                        <span className="text-sm text-gray-500">{formatDate(complaint.created_at)}</span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        <button
                          onClick={() => handleViewDetails(complaint)}
                          className="p-2 rounded-lg hover:bg-indigo-50 text-gray-400 hover:text-indigo-600 transition-colors"
                          title="View details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between text-sm">
              <span className="text-xs text-gray-500">
                Showing {startIndex + 1} to {Math.min(startIndex + ITEMS_PER_PAGE, filteredComplaints.length)} of {filteredComplaints.length} entries
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-all text-sm"
                >
                  Previous
                </button>
                <span className="px-3 py-1.5 rounded-lg bg-indigo-100 text-indigo-700 text-sm font-medium">
                  {currentPage} / {totalPages}
                </span>
                <button
                  onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                  disabled={currentPage === totalPages}
                  className="px-3 py-1.5 rounded-lg bg-gray-100 text-gray-600 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-all text-sm"
                >
                  Next
                </button>
              </div>
            </div>
          </>
        )}
      </motion.div>

      {/* ─── Create Complaint Modal ──────────────────────────────────── */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <CreateComplaintModal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} onSubmit={handleCreateComplaint} loading={creating}>{children}</CreateComplaintModal>
        )}
      </AnimatePresence>

      {/* ─── Complaint Detail Drawer ──────────────────────────────────── */}
      <AnimatePresence>
        {isDetailDrawerOpen && selectedComplaint && (
          <ComplaintDetailDrawer
            isOpen={isDetailDrawerOpen}
            onClose={() => {
              setIsDetailDrawerOpen(false);
              setSelectedComplaint(null);
            }}
            complaint={selectedComplaint}
          />
        )}
      </AnimatePresence>

      {/* ─── Footer ────────────────────────────────────────────────── */}
      <div className="mt-8 pt-4 border-t border-gray-200 text-center text-xs text-gray-400">
        <p>© 2024 Smart School Management System • Complaints Module</p>
      </div>
    </div>
  );
};

export default ParentComplaint;