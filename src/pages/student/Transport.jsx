// src/modules/student/pages/Transport.jsx

/**
 * ============================================
 * STUDENT TRANSPORT - COMPLETE
 * ============================================
 * 
 * Purpose: View bus route, stops, and transport attendance
 * 
 * API Endpoints:
 * - GET /api/transport/bus-students/ - List bus students
 * - GET /api/transport/transport-attendance/ - List transport attendance
 * - GET /api/transport/routes/ - List routes
 * - GET /api/transport/bus-stops/ - List bus stops
 * - GET /api/transport/buses/ - List buses
 * 
 * USAGE OF NEW API FIELDS:
 * - bus_number from bus-students (read-only)
 * - student_name from bus-students (read-only)
 * - pickup_stop_name from bus-students (read-only)
 * - drop_stop_name from bus-students (read-only)
 * 
 * IMPORTANT: These fields are READ-ONLY - only appear in responses.
 * Do NOT send them in POST/PATCH request bodies.
 * ============================================
 */

import { LoadingState } from "@/components/shared/ListState";
import { useEffect, useState, useMemo, useRef, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
import { Bus, Calendar, CheckCircle, AlertCircle, RefreshCw, Filter, ChevronDown, User, Target } from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";

import {
  fetchBusStudents,
  fetchTransportAttendance,
  fetchRoutes,
} from "@/store/student/studentThunks";
import {
  selectStudentBusStudents,
  selectStudentTransportAttendance,
  selectStudentRoutes,
  selectStudentLoading,
  selectStudentError,
  selectStudentProfile,
} from "@/store/student/studentSlice";
import Toast from "@/components/student/transport/Toast";
import PremiumStatCard from "@/components/student/transport/PremiumStatCard";
import BusCard from "@/components/student/transport/BusCard";
import AttendanceCard from "@/components/student/transport/AttendanceCard";
import RouteMap from "@/components/student/transport/RouteMap";
import PremiumEmptyState from "@/components/student/transport/PremiumEmptyState";
import TransportModal from "@/components/student/transport/TransportModal";


// ─── Main Component ────────────────────────────────────────────────────

function Transport() {
  const dispatch = useDispatch();
  const busStudents = useSelector(selectStudentBusStudents);
  const transportAttendance = useSelector(selectStudentTransportAttendance);
  const routes = useSelector(selectStudentRoutes);
  const profile = useSelector(selectStudentProfile);
  const loading = useSelector(selectStudentLoading);
  const error = useSelector(selectStudentError);

  const containerRef = useRef(null);
  const [selectedBus, setSelectedBus] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [toast, setToast] = useState(null);

  // ─── Load Data ──────────────────────────────────────────────────
  const loadData = useCallback(async () => {
    try {
      await Promise.all([
        dispatch(fetchBusStudents()).unwrap(),
        dispatch(fetchTransportAttendance()).unwrap(),
        dispatch(fetchRoutes()).unwrap(),
      ]);
    } catch (err) {
      console.error("❌ Error loading transport data:", err);
      setToast({ message: "Failed to load transport data", type: "error" });
    }
  }, [dispatch]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  // ─── Debug new API fields ──────────────────────────────────────
  useEffect(() => {
    if (busStudents && busStudents.length > 0) {
    }
    if (transportAttendance && transportAttendance.length > 0) {
    }
  }, [busStudents, transportAttendance]);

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
    const totalBuses = busStudents?.length || 0;
    const activeBuses = busStudents?.filter((b) => {
      const status = b.bus?.status || b.status || "active";
      return status?.toLowerCase() === "active";
    }).length || 0;
    const attendanceCount = transportAttendance?.length || 0;
    const presentCount = transportAttendance?.filter((a) => a.boarded && a.dropped).length || 0;
    const attendanceRate = attendanceCount > 0 ? Math.round((presentCount / attendanceCount) * 100) : 0;

    return { totalBuses, activeBuses, attendanceCount, presentCount, attendanceRate };
  }, [busStudents, transportAttendance]);

  // ─── Filter bus students ──────────────────────────────────────
  const filteredBusStudents = useMemo(() => {
    if (!busStudents) return [];
    if (filterStatus === "all") return busStudents;
    if (filterStatus === "active") {
      return busStudents.filter((b) => {
        const status = b.bus?.status || b.status || "active";
        return status?.toLowerCase() === "active";
      });
    }
    if (filterStatus === "inactive") {
      return busStudents.filter((b) => {
        const status = b.bus?.status || b.status || "active";
        return status?.toLowerCase() !== "active";
      });
    }
    return busStudents;
  }, [busStudents, filterStatus]);

  // ─── Handlers ──────────────────────────────────────────────────
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData();
    setIsRefreshing(false);
    setToast({ message: "Transport data refreshed", type: "info" });
  };

  const handleViewDetails = (busStudent) => {
    setSelectedBus(busStudent);
    setShowDetailsModal(true);
  };

  const handleCloseDetails = () => {
    setShowDetailsModal(false);
    setSelectedBus(null);
  };

  const profileName = profile?.user_name || profile?.name || "Student";

  if (loading && !busStudents?.length) {
    return (
      <LoadingState label="Loading transport data..." />
    );
  }

  return (
    <div ref={containerRef} className="min-h-screen bg-gray-50/50 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl mx-auto">
      <AnimatePresence>
        {toast && <Toast {...toast} onClose={() => setToast(null)} />}
      </AnimatePresence>

      {/* ─── Page Header ────────────────────────────────────────────── */}
      <PageHeader
        title="Transport"
        subtitle="View your bus route, stops, and transport attendance"
        breadcrumbs={["Student", "Transport"]}
        bgColor="bg-indigo-50"
        actions={
          <div className="flex items-center gap-3 flex-wrap">
            {profileName && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 bg-white/80 rounded-lg text-xs font-medium text-indigo-700">
                <User className="h-3.5 w-3.5" />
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
          </div>
        }
      />

      <div className="mt-6" />

      {/* ─── Stats ────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Total Buses"
            value={stats.totalBuses}
            subtext="Assigned to you"
            icon={Bus}
            color="indigo"
            delay={0.05}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Active"
            value={stats.activeBuses}
            subtext="Currently running"
            icon={CheckCircle}
            color="emerald"
            delay={0.1}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Attendance"
            value={`${stats.attendanceRate}%`}
            subtext={`${stats.presentCount}/${stats.attendanceCount} trips`}
            icon={Target}
            color="blue"
            delay={0.15}
          />
        </div>
        <div className="stat-card-animate">
          <PremiumStatCard
            label="Trips"
            value={stats.attendanceCount}
            subtext="Total recorded"
            icon={Calendar}
            color="purple"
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

      {/* ─── Bus List ────────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-6 space-y-4"
      >
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-gray-800">Your Buses</h2>
            {busStudents?.length > 0 && (
              <span className="text-xs font-medium text-white bg-indigo-600 px-2.5 py-0.5 rounded-full">
                {busStudents.length}
              </span>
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
                {["all", "active", "inactive"].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setFilterStatus(filter)}
                    className={`px-3 py-1.5 text-xs rounded-lg capitalize transition-all ${
                      filterStatus === filter
                        ? "bg-indigo-100 text-indigo-700 font-medium shadow-sm"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {filter === "all" ? "All" : filter}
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

        {filteredBusStudents.length === 0 ? (
          <PremiumEmptyState
            icon={Bus}
            title="No buses assigned"
            description={
              filterStatus !== "all"
                ? `No buses match the "${filterStatus}" filter. Try changing your filter.`
                : "You don't have any buses assigned to you at the moment."
            }
            action={filterStatus !== "all" ? { 
              label: "Show All", 
              onClick: () => setFilterStatus("all") 
            } : undefined}
          />
        ) : (
          <div className="space-y-3">
            {filteredBusStudents.map((busStudent, index) => (
              <BusCard
                key={busStudent.id}
                busStudent={busStudent}
                routes={routes}
                onViewDetails={handleViewDetails}
                index={index}
              />
            ))}
          </div>
        )}
      </motion.div>

      {/* ─── Transport Attendance ────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="mt-6 space-y-4"
      >
        <div className="flex items-center gap-3">
          <h2 className="text-xl font-semibold text-gray-800">Recent Attendance</h2>
          {transportAttendance?.length > 0 && (
            <span className="text-xs font-medium text-white bg-indigo-600 px-2.5 py-0.5 rounded-full">
              {transportAttendance.length}
            </span>
          )}
        </div>

        {transportAttendance.length === 0 ? (
          <PremiumEmptyState
            icon={Calendar}
            title="No attendance records"
            description="Your transport attendance records will appear here once you start using the service."
          />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {transportAttendance.slice(0, 6).map((attendance, index) => (
              <AttendanceCard key={attendance.id} attendance={attendance} index={index} />
            ))}
          </div>
        )}
      </motion.div>

      {/* ─── Route Map ────────────────────────────────────────────────── */}
      {routes && routes.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-6 space-y-4"
        >
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-semibold text-gray-800">Route Map</h2>
            <span className="text-xs font-medium text-white bg-indigo-600 px-2.5 py-0.5 rounded-full">
              {routes.length}
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {routes.slice(0, 2).map((route) => (
              <RouteMap key={route.id} route={route} />
            ))}
          </div>
        </motion.div>
      )}

      {/* ─── Details Modal ────────────────────────────────────────────── */}
      <AnimatePresence>
        {showDetailsModal && selectedBus && (
          <TransportModal
            busStudent={selectedBus}
            routes={routes}
            onClose={handleCloseDetails}
          />
        )}
      </AnimatePresence>

      {/* ─── Footer ────────────────────────────────────────────────── */}
      <div className="mt-8 pt-4 border-t border-gray-200 text-center text-xs text-gray-400">
        <p>© 2024 Smart School Management System • Transport Module</p>
      </div>
    </div>
  );
}

export default Transport;