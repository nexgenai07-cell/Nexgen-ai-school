// src/modules/student/pages/StudentNotification.jsx

/**
 * ============================================
 * STUDENT NOTIFICATION - COMPLETE
 * ============================================
 * 
 * Purpose: Displays student notifications with full API integration
 * Used by: Student module routes
 * 
 * API Endpoints:
 * - GET /api/communication/notifications/ - List notifications
 * - PATCH /api/communication/notifications/{id}/ - Mark as read
 * - POST /api/communication/notifications/mark-all-read/ - Mark all as read
 * - DELETE /api/communication/notifications/{id}/ - Delete notification
 * 
 * USAGE OF NEW API FIELDS:
 * - user_name from notifications (read-only)
 * - sender_name from notifications (read-only)
 * 
 * IMPORTANT: These fields are READ-ONLY - only appear in responses.
 * Do NOT send them in POST/PATCH request bodies.
 * ============================================
 */

import Pagination from "@/components/shared/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { useDebounce } from "@/hooks/useDebounce";
import { LoadingState } from "@/components/shared/ListState";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { Bell, CheckCircle, AlertCircle, RefreshCw, Filter, ChevronDown, Search, X, Check, BellRing, Layers, User } from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";
import * as communicationEndpoints from "@/api/communication.api";
import { fetchProfile } from "@/store/student/studentThunks";
import { selectStudentProfile } from "@/store/student/studentSlice";
import { getUserName, getSenderName, getProfileName } from "@/components/student/notification/utils";
import Toast from "@/components/student/notification/Toast";
import PremiumStatCard from "@/components/student/notification/PremiumStatCard";
import NotificationCard from "@/components/student/notification/NotificationCard";
import NotificationDetailsModal from "@/components/student/notification/NotificationDetailsModal";
import PremiumEmptyState from "@/components/student/notification/PremiumEmptyState";


// ─── Main Component ────────────────────────────────────────────────────

function StudentNotification() {
  const dispatch = useDispatch();
  const profile = useSelector(selectStudentProfile);
  
  const [toast, setToast] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filterType, setFilterType] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  
  // ─── State ──────────────────────────────────────────────────────────
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const containerRef = useRef(null);

  // ─── Fetch Data ──────────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await communicationEndpoints.fetchNotifications();
      
      const data = response.data?.results || response.data || [];
      setNotifications(data);
      
      // Debug: Check for new API fields
      if (data.length > 0) {
      }
      
      // Also fetch profile if not loaded
      if (!profile) {
        await dispatch(fetchProfile()).unwrap();
      }
    } catch (err) {
      console.error('Failed to fetch notifications:', err);
      const msg = err.response?.data?.message || 'Failed to load notifications';
      setError(msg);
      setToast({ message: msg, type: 'error' });
    } finally {
      setLoading(false);
    }
  }, [dispatch, profile]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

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
    const total = notifications?.length || 0;
    const unread = notifications?.filter((n) => !n.is_read).length || 0;
    const read = notifications?.filter((n) => n.is_read).length || 0;
    
    // Count by type
    const byType = {};
    notifications?.forEach((n) => {
      const type = n.type || "general";
      byType[type] = (byType[type] || 0) + 1;
    });

    return { total, unread, read, byType };
  }, [notifications]);

  // ─── Filter notifications ──────────────────────────────────────
  const filteredNotifications = useMemo(() => {
    if (!notifications) return [];
    
    let filtered = notifications.filter((n) => {
      const matchesType = filterType === "all" || n.type?.toLowerCase() === filterType;
      const searchLower = debouncedSearchTerm.toLowerCase();
      const matchesSearch = debouncedSearchTerm === "" || 
        n.title?.toLowerCase().includes(searchLower) ||
        n.message?.toLowerCase().includes(searchLower) ||
        getSenderName(n)?.toLowerCase().includes(searchLower) ||
        getUserName(n)?.toLowerCase().includes(searchLower);
      return matchesType && matchesSearch;
    });

    // Sort: Unread first, then by date (newest first)
    filtered.sort((a, b) => {
      if (a.is_read !== b.is_read) return a.is_read ? 1 : -1;
      return new Date(b.created_at) - new Date(a.created_at);
    });

    return filtered;
  }, [notifications, filterType, debouncedSearchTerm]);
  const notificationsPages = usePagination(filteredNotifications);

  // ─── Handlers ──────────────────────────────────────────────────
  
  const handleMarkRead = async (id) => {
    try {
      await communicationEndpoints.updateNotificationsById(id, { is_read: true });
      setNotifications(prev => 
        prev.map(n => n.id === id ? { ...n, is_read: true } : n)
      );
      
      // If this notification is currently selected in modal, update it
      if (selectedNotification && selectedNotification.id === id) {
        setSelectedNotification(prev => ({ ...prev, is_read: true }));
      }
      
      setToast({ message: "✅ Notification marked as read", type: "success" });
    } catch {
      setToast({ message: "Failed to mark as read", type: "error" });
    }
  };

  const handleMarkAllRead = async () => {
    try {
      await communicationEndpoints.createNotificationsMarkAllRead();
      setNotifications(prev => 
        prev.map(n => ({ ...n, is_read: true }))
      );
      setToast({ message: "✅ All notifications marked as read", type: "success" });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to mark all as read';
      setToast({ message: msg, type: "error" });
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchData();
    setIsRefreshing(false);
    setToast({ message: "🔄 Notifications refreshed", type: "info" });
  };

  const handleViewDetails = (notification) => {
    setSelectedNotification(notification);
    setIsDetailsModalOpen(true);
  };

  const handleDelete = async (id) => {
    try {
      await communicationEndpoints.removeNotificationsById(id);
      setNotifications(prev => prev.filter(n => n.id !== id));
      setToast({ message: "🗑️ Notification deleted", type: "info" });
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to delete notification';
      setToast({ message: msg, type: "error" });
    }
  };

  const handleCloseDetails = () => {
    setIsDetailsModalOpen(false);
    setSelectedNotification(null);
  };

  // ─── Get unique notification types ────────────────────────────
  const notificationTypes = useMemo(() => {
    const types = new Set();
    notifications?.forEach(n => {
      if (n.type) types.add(n.type);
    });
    return Array.from(types);
  }, [notifications]);

  const profileName = getProfileName(profile);

  if (loading && !notifications?.length) {
    return (
      <LoadingState label="Loading notifications..." />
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
        title="Notifications"
        subtitle="Stay updated with your latest notifications"
        breadcrumbs={["Student", "Notifications"]}
        bgColor="bg-indigo-50"
        actions={
          <div className="flex items-center gap-3 flex-wrap">
            {profileName && (
              <span className="flex items-center gap-2 px-3 py-1.5 bg-white/80 rounded-lg text-sm font-medium text-indigo-700">
                <User className="h-4 w-4" />
                {profileName}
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
            {stats.unread > 0 && (
              <button
                onClick={handleMarkAllRead}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:shadow-lg hover:shadow-indigo-500/25 transition-all"
              >
                <Check className="h-4 w-4" />
                Mark All Read
              </button>
            )}
          </div>
        }
      />

      <div className="mt-6" />

      {/* ─── Stats ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Total"
            value={stats.total}
            subtext="All notifications"
            icon={Bell}
            color="indigo"
            delay={0.05}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Unread"
            value={stats.unread}
            subtext={stats.unread > 0 ? "New notifications" : "All caught up!"}
            icon={BellRing}
            color="amber"
            delay={0.1}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Read"
            value={stats.read}
            subtext="Already seen"
            icon={CheckCircle}
            color="emerald"
            delay={0.15}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Types"
            value={notificationTypes.length}
            subtext="Different categories"
            icon={Layers}
            color="blue"
            delay={0.2}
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
              placeholder="Search notifications by title, message, or sender..."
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
                showFilters || filterType !== "all"
                  ? "bg-indigo-100 text-indigo-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Filter size={14} />
              Type
              {filterType !== "all" && (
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
                <button
                  onClick={() => setFilterType("all")}
                  className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                    filterType === "all"
                      ? "bg-indigo-100 text-indigo-700 font-medium shadow-sm"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  All
                </button>
                {notificationTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilterType(type)}
                    className={`px-3 py-1.5 text-xs rounded-lg capitalize transition-all ${
                      filterType === type
                        ? "bg-indigo-100 text-indigo-700 font-medium shadow-sm"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {type}
                  </button>
                ))}
                {filterType !== "all" && (
                  <button
                    onClick={() => setFilterType("all")}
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

      {/* ─── Notifications List ────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-6 space-y-4"
      >
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Your Notifications</h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Showing {filteredNotifications.length} of {notifications.length} notifications
            </p>
          </div>
          <span className="text-xs font-medium text-gray-400">
            {filteredNotifications.length} {filteredNotifications.length === 1 ? 'notification' : 'notifications'}
          </span>
        </div>

        {filteredNotifications.length === 0 ? (
          <PremiumEmptyState
            icon={Bell}
            title={searchTerm ? "No matching notifications found" : "No notifications yet"}
            description={
              searchTerm 
                ? `No notifications found matching "${searchTerm}". Try adjusting your search.`
                : filterType !== "all"
                ? `No notifications of type "${filterType}". Try changing the filter.`
                : "You're all caught up! New notifications will appear here."
            }
            action={(searchTerm || filterType !== "all") ? { 
              label: "Clear Filters", 
              onClick: () => {
                setSearchTerm("");
                setFilterType("all");
              }
            } : undefined}
          />
        ) : (
          <>
<div className="space-y-3">
            {notificationsPages.pageItems.map((notification) => (
              <NotificationCard
                key={notification.id}
                notification={notification}
                onMarkRead={handleMarkRead}
                onViewDetails={handleViewDetails}
                onDelete={handleDelete}
              />
            ))}
          </div>
<Pagination {...notificationsPages} />
</>
        )}
      </motion.div>

      {/* ─── Notification Details Modal ────────────────────────────────── */}
      <AnimatePresence>
        {isDetailsModalOpen && selectedNotification && (
          <NotificationDetailsModal
            notification={selectedNotification}
            onClose={handleCloseDetails}
            onMarkRead={handleMarkRead}
          />
        )}
      </AnimatePresence>

      {/* ─── Footer ────────────────────────────────────────────────── */}
      <div className="mt-8 pt-4 border-t border-gray-200 text-center text-xs text-gray-400">
        <p>© 2024 Smart School Management System • Notifications Module</p>
      </div>
    </div>
  );
}

export default StudentNotification;