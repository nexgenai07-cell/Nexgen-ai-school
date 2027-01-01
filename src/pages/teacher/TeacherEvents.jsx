/**
 * Teacher Events page.
 *
 * Teachers can view, search and filter school events.
 * Registration is not offered: the backend only allows admin and staff
 * to register students for events.
 *
 * API: GET /api/events/events/, GET /api/events/event-participation/
 */

import { useState, useEffect, useMemo, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-hot-toast";
import { Calendar, MapPin, Clock, Search, Eye, Filter, ChevronDown, CheckCircle, User, Users, AlertCircle, RefreshCw, X, Grid, List, Sparkles, Zap, ChevronLeft, ChevronRight } from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { EmptyState } from "@/components/shared/ListState";
import { useDebounce } from "@/hooks/useDebounce";
import { fetchEvents, fetchEventParticipations } from "@/store/teacher/teacherThunks";
import { selectTeacherEvents, selectTeacherEventParticipations, selectTeacherLoading, selectTeacherError } from "@/store/teacher/teacherSlice";
import { EVENT_TYPES } from "@/components/teacher/events/constants";
import { formatDate, getTypeBadge, getStatusBadge, isUpcoming, getDaysRemaining } from "@/components/teacher/events/utils";
import StatCard from "@/components/teacher/events/StatCard";
import EventDetailModal from "@/components/teacher/events/EventDetailModal";

const ITEMS_PER_PAGE = 9;
const STATUS_OPTIONS = ["all", "upcoming", "past"];

/** Pill style button used by the filters. */
const FilterButton = ({ active, onClick, children }) => (
  <button
    onClick={onClick}
    className={`px-3 py-1.5 text-xs rounded-lg capitalize transition-all ${
      active ? "bg-purple-50 text-purple-700 font-medium" : "bg-gray-50 text-gray-600 hover:bg-gray-100"
    }`}
  >
    {children}
  </button>
);

export default function TeacherEvents() {
  const dispatch = useDispatch();

  // ─── Redux State
  const events = useSelector(selectTeacherEvents);
  const participations = useSelector(selectTeacherEventParticipations);
  const loading = useSelector(selectTeacherLoading);
  const error = useSelector(selectTeacherError);

  // ─── Local State
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState("card");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // ─── Data Fetching

  /** Loads events and their registrations. */
  const fetchAllData = useCallback(
    () => Promise.all([dispatch(fetchEvents()), dispatch(fetchEventParticipations())]),
    [dispatch]
  );

  useEffect(() => {
    fetchAllData();
  }, [fetchAllData]);

  /** Reloads data and reports the actual outcome. */
  const handleRefresh = async () => {
    const responses = await fetchAllData();
    if (responses.some((r) => r.meta.requestStatus === "rejected")) {
      toast.error("Failed to refresh events");
    } else {
      toast.success("Data refreshed");
    }
  };

  // ─── Derived Data

  /** Number of students registered for an event. */
  const getRegisteredCount = (eventId) => participations.filter((p) => p.event === eventId).length;

  const filteredEvents = useMemo(() => {
    const search = debouncedSearchTerm.toLowerCase();
    return events.filter((e) => {
      const text = [e.name, e.description, e.location, e.organizer_name].join(" ").toLowerCase();
      const matchesType = filterType === "all" || e.event_type === filterType;
      const matchesStatus =
        filterStatus === "all" || (filterStatus === "upcoming") === isUpcoming(e.event_date);
      return text.includes(search) && matchesType && matchesStatus;
    });
  }, [events, debouncedSearchTerm, filterType, filterStatus]);

  const upcomingCount = events.filter((e) => isUpcoming(e.event_date)).length;

  const totalPages = Math.max(1, Math.ceil(filteredEvents.length / ITEMS_PER_PAGE));
  const page = Math.min(currentPage, totalPages);
  const pageItems = filteredEvents.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  const hasActiveFilters = Boolean(searchTerm) || filterType !== "all" || filterStatus !== "all";

  /** Resets search and filters. */
  const clearFilters = () => {
    setSearchTerm("");
    setFilterType("all");
    setFilterStatus("all");
    setCurrentPage(1);
  };

  // ─── Render

  return (
    <div className="space-y-4 sm:space-y-6 px-3 sm:px-4 lg:px-6 max-w-7xl mx-auto py-4 sm:py-6">
      <PageHeader
        title="Events"
        subtitle="View school events"
        breadcrumbs={["Teacher", "Events"]}
        bgColor="bg-purple-50"
        actions={
          <button
            onClick={handleRefresh}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-purple-700 bg-purple-50 hover:bg-purple-100 disabled:opacity-50"
          >
            <RefreshCw className={`h-4 w-4 ${loading ? "animate-spin" : ""}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        }
      />

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600" />
          <p className="text-sm font-medium text-red-700">{error}</p>
        </div>
      )}

      {/* ─── Statistics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        <StatCard title="Total Events" value={events.length} icon={Calendar} color="indigo" isLoading={loading} />
        <StatCard title="Upcoming" value={upcomingCount} icon={Sparkles} color="emerald" isLoading={loading} />
        <StatCard title="Past" value={events.length - upcomingCount} icon={Clock} color="gray" isLoading={loading} />
        <StatCard title="Student Registrations" value={participations.length} icon={CheckCircle} color="purple" isLoading={loading} />
      </div>

      {/* ─── Search and Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search events by name, location, organizer, or description..."
              value={searchTerm}
              onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
              className="w-full pl-10 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            {[["card", Grid], ["table", List]].map(([mode, Icon]) => (
              <button
                key={mode}
                onClick={() => setViewMode(mode)}
                title={`${mode} view`}
                className={`p-2 rounded-lg ${viewMode === mode ? "bg-white shadow-sm text-gray-900" : "text-gray-500"}`}
              >
                <Icon className="h-4 w-4" />
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-gray-100 text-gray-600 hover:bg-gray-200"
          >
            <Filter className="h-4 w-4" />
            Filters
            <ChevronDown className={`h-4 w-4 transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </button>
        </div>

        {showFilters && (
          <div className="pt-4 mt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase mb-2">Event Type</p>
              <div className="flex flex-wrap gap-2">
                {["all", ...Object.keys(EVENT_TYPES)].map((type) => (
                  <FilterButton key={type} active={filterType === type} onClick={() => { setFilterType(type); setCurrentPage(1); }}>
                    {type}
                  </FilterButton>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase mb-2">Status</p>
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.map((status) => (
                  <FilterButton key={status} active={filterStatus === status} onClick={() => { setFilterStatus(status); setCurrentPage(1); }}>
                    {status}
                  </FilterButton>
                ))}
              </div>
            </div>
            {hasActiveFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1 text-sm text-gray-600 hover:text-gray-800">
                <X className="h-4 w-4" />
                Clear All Filters
              </button>
            )}
          </div>
        )}
      </div>

      {/* ─── Events List */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size="lg" />
        </div>
      ) : filteredEvents.length === 0 ? (
        <EmptyState
          icon={Calendar}
          title={hasActiveFilters ? "No matching events found" : "No events available"}
          description={hasActiveFilters ? "Try adjusting your search or filters." : "Check back later for updates."}
          actionLabel="Clear All Filters"
          onAction={clearFilters}
        />
      ) : viewMode === "card" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {pageItems.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 p-4 sm:p-5 hover:shadow-md"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="text-sm font-semibold text-gray-800 line-clamp-1">{event.name}</h4>
                  {getTypeBadge(event.event_type)}
                </div>
                {getStatusBadge(event.event_date)}
              </div>

              <div className="space-y-2 flex-1 text-xs text-gray-500">
                <p className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" />{event.location || "Location TBD"}</p>
                <p className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" />{formatDate(event.event_date)}</p>
                {event.organizer_name && (
                  <p className="flex items-center gap-2"><User className="w-3.5 h-3.5" />{event.organizer_name}</p>
                )}
                {isUpcoming(event.event_date) && (
                  <p className="flex items-center gap-2 text-emerald-600">
                    <Zap className="w-3.5 h-3.5" />{getDaysRemaining(event.event_date)} days remaining
                  </p>
                )}
                <p className="flex items-center gap-2"><Users className="w-3.5 h-3.5" />{getRegisteredCount(event.id)} students registered</p>
                {event.description && <p className="text-gray-600 line-clamp-2">{event.description}</p>}
              </div>

              <button
                onClick={() => setSelectedEvent(event)}
                className="mt-4 px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-50 rounded-lg hover:bg-gray-100 flex items-center justify-center gap-1"
              >
                <Eye className="w-3.5 h-3.5" />
                Details
              </button>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full min-w-[800px] text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                {["Event", "Type", "Location", "Date", "Status", "Registered", "Actions"].map((heading) => (
                  <th key={heading} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase">{heading}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {pageItems.map((event) => (
                <tr key={event.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-800">{event.name}</td>
                  <td className="px-4 py-3">{getTypeBadge(event.event_type)}</td>
                  <td className="px-4 py-3 text-gray-600">{event.location || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">{formatDate(event.event_date)}</td>
                  <td className="px-4 py-3">{getStatusBadge(event.event_date)}</td>
                  <td className="px-4 py-3 text-gray-600">{getRegisteredCount(event.id)}</td>
                  <td className="px-4 py-3">
                    <button onClick={() => setSelectedEvent(event)} title="View Details" className="p-1.5 rounded-lg text-gray-400 hover:text-blue-600">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ─── Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 bg-white rounded-xl shadow-sm border border-gray-100">
          <span className="text-xs text-gray-500">Page {page} of {totalPages}</span>
          <div className="flex gap-1">
            <button onClick={() => setCurrentPage(page - 1)} disabled={page === 1} className="p-1.5 rounded-lg border border-gray-200 disabled:opacity-30">
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button onClick={() => setCurrentPage(page + 1)} disabled={page === totalPages} className="p-1.5 rounded-lg border border-gray-200 disabled:opacity-30">
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* ─── Detail Modal */}
      <AnimatePresence>
        {selectedEvent && (
          <EventDetailModal
            isOpen
            event={selectedEvent}
            registeredCount={getRegisteredCount(selectedEvent.id)}
            onClose={() => setSelectedEvent(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}