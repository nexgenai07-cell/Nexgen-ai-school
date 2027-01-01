/**
 * TEACHER MESSAGES - COMPLETE
 *
 * Purpose: View and send messages
 * Used by: Teacher module routes
 *
 * Features:
 * - View messages list
 * - Send new messages
 * - Reply to messages
 * - Edit sent messages (only while unread, within 15 minutes)
 * - Read receipt on sent messages
 * - Mark messages as read
 * - Delete messages
 * - Filter by status (all, unread, read)
 * - Search by subject, sender, or message content
 * - Card and Table view modes
 * - Responsive design
 * - Toast notifications
 * - GSAP animations
 * - Framer Motion transitions
 * - Uses common PageHeader component
 *
 * API Endpoints (from Smart_School_API_Documentation):
 * - GET /api/communication/messages/ - Get messages
 * - POST /api/communication/messages/ - Send message
 * - PATCH /api/communication/messages/{id}/ - Update message
 * - DELETE /api/communication/messages/{id}/ - Delete message
 * - GET /api/users/students/ - Get students (for recipient selection)
 * - GET /api/users/teachers/me - Get teacher profile
 *
 * USAGE OF API fields:
 * - sender_name instead of sender?.name or sender?.user?.name
 * - receiver_name instead of receiver?.name or receiver?.user?.name
 *
 * IMPORTANT: sender_name and receiver_name are READ-ONLY.
 * Do NOT send them in POST/PATCH request bodies.
 *
*/

import { useDebounce } from "@/hooks/useDebounce";
import { confirmDialog } from "@/utils/confirmDialog";
import { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { toast } from "react-hot-toast";
import { MessageSquare, Search, Eye, Reply, Trash2, Mail, MailOpen, Filter, ChevronDown, ChevronLeft, ChevronRight, CheckCircle, X, Grid, List, AlertCircle, RefreshCw, Plus, Calendar, Pencil, CheckCheck } from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

// ─── Redux
import {
  fetchMessages,
  sendMessage,
  updateMessage,
  deleteMessage,
  fetchStudents,
  fetchProfile,
} from "@/store/teacher/teacherThunks";

import {
  selectTeacherMessages,
  selectTeacherStudents,
  selectTeacherLoading,
  selectTeacherSubmitting,
  selectTeacherError,
  selectTeacherSuccessMessage,
  selectTeacherProfile,
} from "@/store/teacher/teacherSlice";
import { formatDate, getStatusBadge, getInitials, getRandomColor, containerVariants, itemVariants } from "@/components/teacher/messages/utils";
import StatCard from "@/components/teacher/messages/StatCard";
import MessageDetailModal from "@/components/teacher/messages/MessageDetailModal";
import ComposeMessageModal from "@/components/teacher/messages/ComposeMessageModal";


// ─── Main Component

export default function TeacherMessages() {
  const dispatch = useDispatch();
  const containerRef = useRef(null);

  // ─── Redux State
  const rawMessages = useSelector(selectTeacherMessages);
  const students = useSelector(selectTeacherStudents);
  const profile = useSelector(selectTeacherProfile);
  const loading = useSelector(selectTeacherLoading);
  const submitting = useSelector(selectTeacherSubmitting);
  const error = useSelector(selectTeacherError);
  const successMessage = useSelector(selectTeacherSuccessMessage);

  // "seen" keeps the real read status of sent messages.
  // Only messages received by this teacher can show as unread.
  const messages = useMemo(
    () => rawMessages.map((m) => ({
      ...m,
      seen: m.is_read,
      is_read: m.receiver !== profile?.user || m.is_read,
    })),
    [rawMessages, profile]
  );

  // ─── Local State
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyTo, setReplyTo] = useState(null);
  // Message being edited; null means a new message or a reply.
  const [editing, setEditing] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isComposeOpen, setIsComposeOpen] = useState(false);
  const [dataFetched, setDataFetched] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("card");
  const [currentPage, setCurrentPage] = useState(1);
  const [actionLoading, setActionLoading] = useState(false);

  const ITEMS_PER_PAGE = 9;

  // ─── Edit Rules

  // A sent message can be edited only while unread and within 15 minutes of sending.
  const EDIT_WINDOW_MS = 15 * 60 * 1000;

  const canEdit = (message) =>
    message.sender === profile?.user &&
    !message.seen &&
    Date.now() - new Date(message.created_at).getTime() < EDIT_WINDOW_MS;

  // ─── Create student map for fallback
  const studentMap = useMemo(() => {
    const map = {};
    students.forEach(s => {
      // Messages reference user IDs, so key the map by s.user rather than s.id.
      map[s.user] = s.user_name || s.name || s.user?.name || `Student ${s.id}`;
    });
    return map;
  }, [students]);

  // ─── Smart Name Resolution using API fields

  const getSenderName = useCallback((message) => {
    //  1. PRIORITY: Use sender_name from API (this is the new field!)
    if (message.sender_name && message.sender_name !== 'Unknown' && message.sender_name !== 'null') {
      return message.sender_name;
    }

    // 2. FALLBACK: Check if it's a student (from our fetched data)
    if (studentMap[message.sender]) {
      return studentMap[message.sender];
    }

    // 3. FALLBACK: Check if it's the current teacher
    if (profile && message.sender === profile.user) {
      return profile.user_name || profile.name || 'You (Teacher)';
    }

    // 4. LAST RESORT: Show ID with hint
    return `User ${message.sender}`;
  }, [studentMap, profile]);

  const getReceiverName = useCallback((message) => {
    //  1. PRIORITY: Use receiver_name from API (this is the new field!)
    if (message.receiver_name && message.receiver_name !== 'Unknown' && message.receiver_name !== 'null') {
      return message.receiver_name;
    }

    // 2. FALLBACK: Check if it's a student
    if (studentMap[message.receiver]) {
      return studentMap[message.receiver];
    }

    // 3. FALLBACK: Check if it's the current teacher
    if (profile && message.receiver === profile.user) {
      return profile.user_name || profile.name || 'You (Teacher)';
    }

    // 4. LAST RESORT: Show ID with hint
    return `User ${message.receiver}`;
  }, [studentMap, profile]);

  // ─── Fetch Data

  const fetchAllData = useCallback(async () => {
    try {
      await Promise.all([
        // Request the maximum page size (API default is only 20).
        dispatch(fetchMessages({ page_size: 100 })),
        dispatch(fetchStudents({ page_size: 100 })),
        dispatch(fetchProfile()),
      ]);

      setDataFetched(true);
    } catch (err) {
      console.error("❌ Failed to fetch data:", err);
      toast.error("Failed to load messages. Please refresh.");
    }
  }, [dispatch]);

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  // ─── GSAP Animations

  useEffect(() => {
    if (loading) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        containerRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [loading]);

  // ─── Computed Values

  const filteredMessages = useMemo(() => {
    let filtered = Array.isArray(messages) ? [...messages] : [];

    if (debouncedSearchTerm) {
      const search = debouncedSearchTerm.toLowerCase();
      filtered = filtered.filter(m =>
        (m.subject || "").toLowerCase().includes(search) ||
        (m.message || m.content || m.text || "").toLowerCase().includes(search) ||
        //  Search using sender_name and receiver_name
        (m.sender_name || "").toLowerCase().includes(search) ||
        (m.receiver_name || "").toLowerCase().includes(search)
      );
    }

    if (filterStatus === "unread") {
      filtered = filtered.filter(m => m.is_read === false || m.is_read === 'false');
    } else if (filterStatus === "read") {
      filtered = filtered.filter(m => m.is_read === true || m.is_read === 'true');
    }

    return filtered;
  }, [messages, debouncedSearchTerm, filterStatus]);

  // ─── Pagination

  const totalPages = Math.max(1, Math.ceil(filteredMessages.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filteredMessages.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  // ─── Stats

  const stats = useMemo(() => {
    const messagesArray = Array.isArray(messages) ? messages : [];

    const total = messagesArray.length;
    const unread = messagesArray.filter(m => m.is_read === false || m.is_read === 'false').length;
    const read = messagesArray.filter(m => m.is_read === true || m.is_read === 'true').length;

    return {
      total,
      unread,
      read,
    };
  }, [messages]);

  const hasActiveFilters = searchTerm || filterStatus !== "all";

  // ─── Handlers

  /**
   * Event handler for view message.
   */
  const handleViewMessage = (message) => {
    setSelectedMessage(message);
    setIsDetailOpen(true);
  };

  /**
   * Event handler for compose.
   */
  const handleCompose = () => {
    setReplyTo(null);
    setEditing(null);
    setIsComposeOpen(true);
  };

  /**
   * Event handler for reply.
   */
  const handleReply = (message) => {
    // When replying to our own message, address the original receiver instead of ourselves.
    const recipient = message.sender === profile?.user ? message.receiver : message.sender;
    setReplyTo({ ...message, sender: recipient });
    setEditing(null);
    setIsComposeOpen(true);
  };

  /**
   * Event handler for edit.
   */
  const handleEdit = (message) => {
    setEditing(message);
    setReplyTo(null);
    setIsComposeOpen(true);
  };

  /**
   * Event handler for send message.
   * Dispatches: sendMessage, updateMessage.
   */
  const handleSendMessage = async (data) => {
    try {
      // Editing changes only the subject and text, never the sender or receiver.
      if (editing) {
        // Re-check on save in case the 15 minutes expired while the form was open.
        if (!canEdit(editing)) {
          toast.error("The 15 minute edit window has expired");
          return;
        }

        await dispatch(updateMessage({ id: editing.id, data: { subject: data.subject, message: data.message } })).unwrap();
        toast.success("Message updated");
        setEditing(null);
        setIsComposeOpen(false);
        await fetchAllData();
        return;
      }

      // The API requires the sender's user ID; profile.id is the teacher ID, not the user ID.
      // sender_name and receiver_name are read-only, so they are not sent.
      const postData = {
        sender: profile.user,
        receiver: Number(data.receiver),
        subject: data.subject,
        message: data.message,
      };

      await dispatch(sendMessage(postData)).unwrap();
      toast.success("Message sent successfully!");
      setIsComposeOpen(false);
      setReplyTo(null);
      await fetchAllData();
    } catch (err) {
      toast.error(err || "Failed to send message");
    }
  };

  /**
   * Event handler for mark read.
   * Dispatches: updateMessage.
   */
  const handleMarkRead = async (id) => {
    setActionLoading(true);
    try {
      //  Do NOT include sender_name or receiver_name in PATCH data
      await dispatch(updateMessage({ id, data: { is_read: true } })).unwrap();
      toast.success("Message marked as read");
      await fetchAllData();
    } catch (err) {
      toast.error(err || "Failed to mark message as read");
    } finally {
      setActionLoading(false);
    }
  };

  /**
   * Event handler for delete message.
   * Dispatches: deleteMessage.
   */
  const handleDeleteMessage = async (id) => {
    setActionLoading(true);
    try {
      await dispatch(deleteMessage(id)).unwrap();
      toast.success("Message deleted successfully");
      await fetchAllData();
    } catch (err) {
      toast.error(err || "Failed to delete message");
    } finally {
      setActionLoading(false);
    }
  };

  /**
   * Event handler for refresh.
   */
  const handleRefresh = async () => {
    setIsRefreshing(true);
    setDataFetched(false);
    await fetchAllData();
    setIsRefreshing(false);
    toast.success("Data refreshed");
  };

  /**
   * Clears filters.
   */
  const clearFilters = () => {
    setSearchTerm("");
    setFilterStatus("all");
    setCurrentPage(1);
    setShowFilters(false);
  };

  // ─── Loading State

  if (loading && !dataFetched && messages.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-gray-600 font-medium">Loading messages...</p>
        </div>
      </div>
    );
  }

  // Read receipt and edit icon for our own messages (shared by card and table view).
  const renderSentActions = (message) => (
    <>
      {message.sender === profile?.user && message.seen && (
        <span title="Read by student" className="p-1.5 text-emerald-600">
          <CheckCheck className="w-4 h-4" />
        </span>
      )}
      {canEdit(message) && (
        <button
          onClick={() => handleEdit(message)}
          className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"
          title="Edit"
        >
          <Pencil className="w-4 h-4" />
        </button>
      )}
    </>
  );

  // ─── Render

  return (
    <div ref={containerRef} className="space-y-4 sm:space-y-6 lg:space-y-8 px-3 sm:px-4 lg:px-6 max-w-7xl mx-auto py-4 sm:py-6">
      
      {/* ─── Page Header*/}
      <PageHeader
        title="Messages"
        subtitle="View and send messages"
        breadcrumbs={["Teacher", "Messages"]}
        bgColor="bg-indigo-50"
        actions={
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing || loading}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-all disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing || loading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              onClick={handleCompose}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
            >
              <Plus className="h-4 w-4" />
              <span className="hidden xs:inline">New Message</span>
              <span className="xs:hidden">New</span>
            </button>
          </div>
        }
      />

      {/* ─── Success/Error Messages*/}
      {successMessage && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3"
        >
          <CheckCircle className="w-5 h-5 text-emerald-600" />
          <p className="text-sm font-medium text-emerald-700">{successMessage}</p>
        </motion.div>
      )}

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3"
        >
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-sm font-medium text-red-700">{error}</p>
        </motion.div>
      )}

      {/* ─── Stats Cards*/}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
        <StatCard title="Total Messages" value={stats.total} icon={MessageSquare} color="blue" isLoading={loading} />
        <StatCard title="Unread" value={stats.unread} icon={Mail} color="amber" isLoading={loading} />
        <StatCard title="Read" value={stats.read} icon={MailOpen} color="emerald" isLoading={loading} />
      </div>

      {/* ─── Premium Filter Bar*/}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 sm:p-5">
          <div className="flex flex-col lg:flex-row lg:items-center gap-4">
            {/* Search*/}
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search by subject, sender, or message..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* View Toggle*/}
            <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
              <button
                onClick={() => setViewMode("card")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "card" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"
                }`}
                title="Card View"
              >
                <Grid className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("table")}
                className={`p-2 rounded-lg transition-all ${
                  viewMode === "table" ? "bg-white shadow-sm text-gray-900" : "text-gray-500 hover:text-gray-700"
                }`}
                title="Table View"
              >
                <List className="h-4 w-4" />
              </button>
            </div>

            {/* Filter Toggle*/}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                showFilters || hasActiveFilters
                  ? "bg-indigo-50 text-indigo-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Filter className="h-4 w-4" />
              Filters
              {hasActiveFilters && (
                <span className="h-5 w-5 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center">
                  {(filterStatus !== "all" ? 1 : 0) + (searchTerm ? 1 : 0)}
                </span>
              )}
              <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* Expanded Filters*/}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="pt-4 mt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Status</label>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {["all", "unread", "read"].map((status) => (
                        <button
                          key={status}
                          onClick={() => setFilterStatus(status)}
                          className={`px-3 py-1.5 text-xs rounded-lg transition-all capitalize ${
                            filterStatus === status
                              ? "bg-indigo-50 text-indigo-700 font-medium"
                              : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          {status === "all" ? "All" : status}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Quick Stats</label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <div className="bg-gray-50 rounded-lg p-2 text-center">
                        <p className="text-sm font-semibold text-gray-800">{filteredMessages.length}</p>
                        <p className="text-[10px] text-gray-500">Filtered</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-2 text-center">
                        <p className="text-sm font-semibold text-gray-800">{stats.unread}</p>
                        <p className="text-[10px] text-gray-500">Unread</p>
                      </div>
                    </div>
                  </div>
                </div>

                {hasActiveFilters && (
                  <div className="mt-4 pt-4 border-t border-gray-100 flex justify-end">
                    <button
                      onClick={clearFilters}
                      className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all flex items-center gap-1"
                    >
                      <X className="h-4 w-4" />
                      Clear All Filters
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ─── Results Summary Banner*/}
      {filteredMessages.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-4 sm:p-5 border border-indigo-100"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-800">Messages Overview</p>
                <p className="text-xs text-gray-500">
                  {filteredMessages.length} messages • 
                  <span className="text-amber-600 ml-1">{stats.unread} unread</span> •
                  <span className="text-emerald-600 ml-1">{stats.read} read</span>
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-indigo-200 text-indigo-800 text-xs font-medium rounded-full">
                {filteredMessages.length} Total
              </span>
              {filterStatus !== "all" && (
                <span className="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-medium rounded-full capitalize">
                  {filterStatus}
                </span>
              )}
            </div>
          </div>
        </motion.div>
      )}

      {/* ─── Messages List*/}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      ) : filteredMessages.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-8 sm:p-12 text-center border border-gray-100">
          <div className="h-16 w-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
            <MessageSquare className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">
            {hasActiveFilters ? "No matching messages found" : "No messages available"}
          </h3>
          <p className="text-gray-500 text-sm max-w-md mx-auto">
            {hasActiveFilters 
              ? "Try adjusting your search or filters to see more results."
              : "Send your first message to start communicating."}
          </p>
          {hasActiveFilters ? (
            <button
              onClick={clearFilters}
              className="mt-4 px-4 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition-colors"
            >
              Clear All Filters
            </button>
          ) : (
            <button
              onClick={handleCompose}
              className="mt-4 px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-colors"
            >
              <Plus className="w-4 h-4 inline mr-1" />
              Compose Message
            </button>
          )}
        </div>
      ) : viewMode === "card" ? (
        // ─── Card View
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5"
        >
          {pageItems.map((message) => {
            const isRead = message.is_read === true || message.is_read === 'true';
            //  Get names using the smart resolvers that prioritize sender_name/receiver_name
            const senderName = getSenderName(message);
            const colorClass = getRandomColor(message.sender || 0);
            
            return (
              <motion.div
                key={message.id}
                variants={itemVariants}
                className={`bg-white rounded-2xl shadow-sm border p-4 sm:p-5 hover:shadow-md transition-all duration-200 ${
                  isRead ? 'border-gray-100' : 'border-indigo-200 bg-indigo-50/30'
                }`}
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`h-10 w-10 rounded-xl flex items-center justify-center text-sm font-bold ${colorClass}`}>
                        {getInitials(senderName)}
                      </div>
                      <div>
                        <h4 className={`text-sm font-semibold line-clamp-1 ${isRead ? 'text-gray-800' : 'text-gray-900'}`}>
                          {message.subject || "No Subject"}
                        </h4>
                        <p className="text-xs text-gray-500 line-clamp-1">From: {senderName}</p>
                      </div>
                    </div>
                    {getStatusBadge(isRead)}
                  </div>

                  <div className="space-y-2 flex-1">
                    <p className={`text-sm line-clamp-2 ${isRead ? 'text-gray-600' : 'text-gray-800'}`}>
                      {message.message || "No message content"}
                    </p>
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{formatDate(message.created_at || message.sent_at)}</span>
                    </div>
                    {!isRead && (
                      <div className="mt-1 flex items-center gap-1 text-xs text-blue-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
                        New
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-2 mt-4 pt-3 border-t border-gray-100">
                    <button
                      onClick={() => handleViewMessage(message)}
                      className="flex-1 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors flex items-center justify-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      View
                    </button>
                    <button
                      onClick={() => handleReply(message)}
                      className="p-1.5 rounded-lg hover:bg-purple-50 text-gray-400 hover:text-purple-600 transition-colors"
                      title="Reply"
                    >
                      <Reply className="w-3.5 h-3.5" />
                    </button>
                    {renderSentActions(message)}
                    {!isRead && (
                      <button
                        onClick={() => handleMarkRead(message.id)}
                        disabled={actionLoading}
                        className="p-1.5 rounded-lg hover:bg-emerald-50 text-gray-400 hover:text-emerald-600 transition-colors"
                        title="Mark as Read"
                      >
                        <MailOpen className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={async () => { if (await confirmDialog("Delete this message?")) handleDeleteMessage(message.id); }}
                      className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      ) : (
        // ─── Table View
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[800px]">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-200">
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Subject</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">From</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">To</th>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pageItems.map((message) => {
                  const isRead = message.is_read === true || message.is_read === 'true';
                  //  Get names using the smart resolvers
                  const senderName = getSenderName(message);
                  const receiverName = getReceiverName(message);
                  
                  return (
                    <tr key={message.id} className={`hover:bg-gray-50 transition-colors ${!isRead ? 'bg-indigo-50/20' : ''}`}>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2">
                          {!isRead && <span className="w-1.5 h-1.5 rounded-full bg-blue-600 shrink-0"></span>}
                          <span className={`text-sm ${!isRead ? 'font-medium text-gray-800' : 'text-gray-600'}`}>
                            {message.subject || "No Subject"}
                          </span>
                        </div>
                      </td>
                      <td className="px-4 py-3 hidden md:table-cell">
                        <span className="text-sm text-gray-600">{senderName}</span>
                      </td>
                      <td className="px-4 py-3 hidden lg:table-cell">
                        <span className="text-sm text-gray-600">{receiverName}</span>
                      </td>
                      <td className="px-4 py-3">
                        {getStatusBadge(isRead)}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => handleViewMessage(message)}
                            className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-600 transition-colors"
                            title="View"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleReply(message)}
                            className="p-1.5 rounded-lg hover:bg-purple-50 text-gray-400 hover:text-purple-600 transition-colors"
                            title="Reply"
                          >
                            <Reply className="w-4 h-4" />
                          </button>
                          {renderSentActions(message)}
                          {!isRead && (
                            <button
                              onClick={() => handleMarkRead(message.id)}
                              disabled={actionLoading}
                              className="p-1.5 rounded-lg hover:bg-emerald-50 text-gray-400 hover:text-emerald-600 transition-colors"
                              title="Mark as Read"
                            >
                              <MailOpen className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            onClick={async () => { if (await confirmDialog("Delete this message?")) handleDeleteMessage(message.id); }}
                            className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 sm:p-6 border-t border-gray-100 bg-gray-50/50">
            <div className="text-xs text-gray-500">
              {filteredMessages.length} messages • 
              <span className="text-amber-600 ml-1">{stats.unread} unread</span> •
              <span className="text-emerald-600 ml-1">{stats.read} read</span>
            </div>
            <div className="text-xs text-gray-400">
              Last updated: {new Date().toLocaleString()}
            </div>
          </div>
        </div>
      )}

      {/* ─── Pagination*/}
      {totalPages > 1 && (
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-100">
          <span className="text-xs text-gray-500">
            Showing {Math.min((currentPage - 1) * ITEMS_PER_PAGE + 1, filteredMessages.length)}–
            {Math.min(currentPage * ITEMS_PER_PAGE, filteredMessages.length)} of {filteredMessages.length} messages
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => {
              let pageNum;
              if (totalPages <= 5) {
                pageNum = i + 1;
              } else if (currentPage <= 3) {
                pageNum = i + 1;
              } else if (currentPage >= totalPages - 2) {
                pageNum = totalPages - 4 + i;
              } else {
                pageNum = currentPage - 2 + i;
              }
              return (
                <button
                  key={pageNum}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${
                    currentPage === pageNum
                      ? 'bg-indigo-600 text-white'
                      : 'hover:bg-gray-100 text-gray-700'
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-30 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ─── Footer*/}
      <div className="text-center text-xs text-gray-400 py-4">
        <p>© 2024 Smart School Management System • Messages Module</p>
        <p className="mt-1">
          {filteredMessages.length} messages • 
          {filterStatus !== "all" ? ` Status: ${filterStatus}` : " All"}
          {searchTerm ? ` • Search: "${searchTerm}"` : ""}
        </p>
      </div>

      {/* ─── Message Detail Modal*/}
      <AnimatePresence>
        {isDetailOpen && selectedMessage && (
          <MessageDetailModal
            isOpen={isDetailOpen}
            message={selectedMessage}
            onClose={() => {
              setIsDetailOpen(false);
              setSelectedMessage(null);
            }}
            onReply={handleReply}
            onDelete={handleDeleteMessage}
            onMarkRead={handleMarkRead}
            loading={actionLoading}
            getSenderName={getSenderName}
            getReceiverName={getReceiverName}
          />
        )}
      </AnimatePresence>

      {/* ─── Compose Message Modal*/}
      <AnimatePresence>
        {isComposeOpen && (
          <ComposeMessageModal
            isOpen={isComposeOpen}
            replyTo={replyTo}
            editMessage={editing}
            onClose={() => {
              setIsComposeOpen(false);
              setReplyTo(null);
              setEditing(null);
            }}
            onSend={handleSendMessage}
            loading={submitting}
            students={students}
          />
        )}
      </AnimatePresence>

    </div>
  );
}