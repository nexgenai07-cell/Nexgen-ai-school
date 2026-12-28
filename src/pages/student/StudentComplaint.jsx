// src/modules/student/pages/StudentComplaint.jsx

/**
 * ============================================
 * STUDENT COMPLAINT - COMPLETE
 * ============================================
 * 
 * Purpose: Student complaint page with full CRUD functionality
 * Used by: Student module routes
 * 
 * API Endpoints:
 * - GET /api/communication/messages/ - List complaints (messages)
 * - POST /api/communication/messages/ - Create complaint
 * - GET /api/communication/messages/{id}/ - Retrieve complaint
 * - PATCH /api/communication/messages/{id}/ - Update complaint
 * - DELETE /api/communication/messages/{id}/ - Delete complaint
 * 
 * USAGE OF NEW API FIELDS:
 * - sender_name from messages (read-only)
 * - receiver_name from messages (read-only)
 * - user_name from notifications (read-only)
 * 
 * IMPORTANT: These fields are READ-ONLY - only appear in responses.
 * Do NOT send them in POST/PATCH request bodies.
 * ============================================
 */

import Pagination from "@/components/shared/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { useDebounce } from "@/hooks/useDebounce";
import { LoadingState } from "@/components/shared/ListState";
import { useState, useMemo, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDispatch, useSelector } from "react-redux";
import { gsap } from "gsap";
import { MessageSquare, Plus, Search, Filter, ChevronDown, Clock, CheckCircle, XCircle, AlertCircle, RefreshCw, User, X } from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";
import * as communicationEndpoints from "@/api/communication.api";
import { fetchProfile } from "@/store/student/studentThunks";
import { selectStudentProfile } from "@/store/student/studentSlice";
import { getSenderName, getReceiverName, getUserName } from "@/components/student/complaint/utils";
import Toast from "@/components/student/complaint/Toast";
import PremiumStatCard from "@/components/student/complaint/PremiumStatCard";
import ComplaintCard from "@/components/student/complaint/ComplaintCard";
import CreateComplaintModal from "@/components/student/complaint/CreateComplaintModal";
import ComplaintDetailsModal from "@/components/student/complaint/ComplaintDetailsModal";
import PremiumEmptyState from "@/components/student/complaint/PremiumEmptyState";


// ─── Main Component ────────────────────────────────────────────────────

function StudentComplaint() {
  const dispatch = useDispatch();
  const profile = useSelector(selectStudentProfile);

  const [toast, setToast] = useState(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ─── State ──────────────────────────────────────────────────────────
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const containerRef = useRef(null);

  // ─── Fetch Data ──────────────────────────────────────────────────
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const [messagesResponse] = await Promise.all([
        communicationEndpoints.fetchMessages(),
        dispatch(fetchProfile()).unwrap(),
      ]);
      
      const data = messagesResponse.data?.results || messagesResponse.data || [];
      setComplaints(data);
      
      // Debug: Check for new API fields
      if (data.length > 0) {
      }
    } catch (err) {
      console.error('Failed to fetch complaints:', err);
      const msg = err.response?.data?.message || 'Failed to load complaints';
      setError(msg);
      setToast({ message: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ─── GSAP Animations ──────────────────────────────────────────────
  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      
      const statCards = document.querySelectorAll('.stat-card-animate');
      if (statCards.length) {
        tl.fromTo(statCards, 
          { opacity: 0, y: 30, scale: 0.95 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.1 }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [loading]);

  // ─── Stats ──────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const total = complaints?.length || 0;
    const pending = complaints?.filter((c) => c.status?.toLowerCase() === "pending").length || 0;
    const inProgress = complaints?.filter((c) => c.status?.toLowerCase() === "in_progress").length || 0;
    const resolved = complaints?.filter((c) => c.status?.toLowerCase() === "resolved").length || 0;
    const rejected = complaints?.filter((c) => c.status?.toLowerCase() === "rejected").length || 0;

    return { total, pending, inProgress, resolved, rejected };
  }, [complaints]);

  // ─── Filter complaints ──────────────────────────────────────────
  const filteredComplaints = useMemo(() => {
    if (!complaints) return [];
    
    let filtered = complaints.filter((c) => {
      const matchesStatus = filterStatus === "all" || c.status?.toLowerCase() === filterStatus;
      const searchLower = debouncedSearchTerm.toLowerCase();
      const matchesSearch = debouncedSearchTerm === "" || 
        (c.subject || c.complaint_type || "").toLowerCase().includes(searchLower) ||
        (c.message || c.description || "").toLowerCase().includes(searchLower) ||
        getSenderName(c)?.toLowerCase().includes(searchLower) ||
        getReceiverName(c)?.toLowerCase().includes(searchLower);
      return matchesStatus && matchesSearch;
    });

    return filtered;
  }, [complaints, filterStatus, debouncedSearchTerm]);
  const complaintsPages = usePagination(filteredComplaints);

  // ─── Handlers ──────────────────────────────────────────────────

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchData();
    setIsRefreshing(false);
    setToast({ message: "Complaints refreshed", type: "info" });
  };

  const handleView = (complaint) => {
    setSelectedComplaint(complaint);
    setIsDetailsModalOpen(true);
  };

  const handleCreateComplaint = async (formData) => {
    setIsSubmitting(true);
    try {
      const payload = {
        subject: formData.subject,
        message: formData.message,
        complaint_type: formData.complaint_type,
        priority: formData.priority,
        against_user: formData.against_user || null,
      };
      
      await communicationEndpoints.createMessages(payload);
      setToast({ message: "✅ Complaint submitted successfully!", type: "success" });
      setIsCreateModalOpen(false);
      await fetchData();
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to submit complaint";
      setToast({ message: msg, type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteComplaint = async (id) => {
    try {
      await communicationEndpoints.removeMessagesById(id);
      setToast({ message: "Complaint deleted successfully", type: "success" });
      await fetchData();
    } catch (err) {
      const msg = err.response?.data?.message || "Failed to delete complaint";
      setToast({ message: msg, type: "error" });
    }
  };

  const handleCloseDetails = () => {
    setIsDetailsModalOpen(false);
    setSelectedComplaint(null);
  };

  const userName = getUserName(profile);

  if (loading && !complaints?.length) {
    return (
      <LoadingState label="Loading complaints..." />
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50/50 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
      {/* Toast */}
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
        breadcrumbs={["Student", "Complaints"]}
        bgColor="bg-indigo-50"
        actions={
          <div className="flex items-center gap-3 flex-wrap">
            {userName && (
              <span className="flex items-center gap-2 px-3 py-1.5 bg-white/80 rounded-lg text-sm font-medium text-indigo-700">
                <User className="h-4 w-4" />
                {userName}
              </span>
            )}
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
              <Plus className="h-4 w-4" />
              New Complaint
            </button>
          </div>
        }
      />

      <div className="mt-6" />

      {/* ─── Stats ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Total"
            value={stats.total}
            subtext="All complaints"
            icon={MessageSquare}
            color="indigo"
            delay={0.05}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Pending"
            value={stats.pending}
            subtext="Awaiting response"
            icon={Clock}
            color="amber"
            delay={0.1}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="In Progress"
            value={stats.inProgress}
            subtext="Being addressed"
            icon={RefreshCw}
            color="blue"
            delay={0.15}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Resolved"
            value={stats.resolved}
            subtext="Completed"
            icon={CheckCircle}
            color="emerald"
            delay={0.2}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Rejected"
            value={stats.rejected}
            subtext="Not addressed"
            icon={XCircle}
            color="rose"
            delay={0.25}
          />
        </div>
      </div>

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

      {/* ─── Filters ────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1 relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-indigo-500 transition-colors" />
            <input
              type="text"
              placeholder="Search complaints by subject, description, or person..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all bg-white/80 backdrop-blur-sm"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-xl transition-all ${
                showFilters || filterStatus !== "all"
                  ? "bg-indigo-100 text-indigo-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Filter size={14} />
              Status
              {filterStatus !== "all" && (
                <span className="h-5 w-5 rounded-full bg-indigo-600 text-white text-[10px] flex items-center justify-center">
                  1
                </span>
              )}
              <ChevronDown size={14} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        {/* Filter Chips */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-3 pb-1 flex flex-wrap gap-2">
                {["all", "pending", "in_progress", "resolved", "rejected"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setFilterStatus(status)}
                    className={`px-3 py-1.5 text-xs rounded-lg capitalize transition-all ${
                      filterStatus === status
                        ? "bg-indigo-100 text-indigo-700 font-medium shadow-sm"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {status === "all" ? "All" : status.replace("_", " ")}
                  </button>
                ))}
                {filterStatus !== "all" && (
                  <button
                    onClick={() => setFilterStatus("all")}
                    className="px-3 py-1.5 text-xs rounded-lg text-rose-600 hover:bg-rose-50 transition-all"
                  >
                    Clear
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* ─── Complaints List ────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Your Complaints</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Showing {filteredComplaints.length} of {complaints.length} complaints
            </p>
          </div>
          <span className="text-xs font-medium text-gray-400">
            {filteredComplaints.length} {filteredComplaints.length === 1 ? 'complaint' : 'complaints'}
          </span>
        </div>

        {filteredComplaints.length === 0 ? (
          <PremiumEmptyState
            icon={MessageSquare}
            title={searchTerm ? "No matching complaints found" : "No complaints yet"}
            description={
              searchTerm 
                ? `No complaints found matching "${searchTerm}". Try adjusting your search.`
                : filterStatus !== "all"
                ? `No complaints with status "${filterStatus.replace('_', ' ')}". Try changing the filter.`
                : "You haven't submitted any complaints yet. Click the 'New Complaint' button to get started."
            }
            action={(searchTerm || filterStatus !== "all") ? { 
              label: "Clear Filters", 
              onClick: () => {
                setSearchTerm("");
                setFilterStatus("all");
              }
            } : undefined}
          />
        ) : (
          <>
<div className="space-y-3">
            {complaintsPages.pageItems.map((complaint) => (
              <ComplaintCard
                key={complaint.id}
                complaint={complaint}
                onViewDetails={handleView}
                onDelete={handleDeleteComplaint}
              />
            ))}
          </div>
<Pagination {...complaintsPages} />
</>
        )}
      </motion.div>

      {/* ─── Create Complaint Modal ──────────────────────────────────── */}
      <AnimatePresence>
        {isCreateModalOpen && (
          <CreateComplaintModal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
            onSubmit={handleCreateComplaint}
            submitting={isSubmitting}
          />
        )}
      </AnimatePresence>

      {/* ─── Complaint Details Modal ──────────────────────────────────── */}
      <AnimatePresence>
        {isDetailsModalOpen && selectedComplaint && (
          <ComplaintDetailsModal
            complaint={selectedComplaint}
            onClose={handleCloseDetails}
          />
        )}
      </AnimatePresence>

      {/* ─── Footer ────────────────────────────────────────────────── */}
      <div className="mt-8 pt-4 border-t border-gray-200 text-center text-xs text-gray-400">
        <p>© 2024 Smart School Management System • Complaints Module</p>
      </div>
    </div>
  );
}

export default StudentComplaint;