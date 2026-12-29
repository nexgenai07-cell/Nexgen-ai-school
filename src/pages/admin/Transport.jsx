/**
 * Transport view.
 *
 * Data comes from: @/api/transport.api, @/api/users.api
 */

import { useDebounce } from "@/hooks/useDebounce";
import { EmptyState } from "@/components/shared/ListState";
import { useState, useEffect, useCallback, useMemo } from "react";
import {
  Search,
  Plus,
  Edit,
  Trash2,
  Bus,
  MapPin,
  Users,
  X,
  RefreshCw,
  AlertCircle,
  Eye,
  CheckCircle,
  StopCircle,
  CalendarDays,
} from "lucide-react";
import PageHeader from "@/components/layouts/PageHeader";
import Button from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { FadeIn } from "@/components/admin/animations/index.jsx";
import Pagination from "@/components/admin/common/TablePagination";
import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import * as transportEndpoints from "@/api/transport.api";
import * as usersEndpoints from "@/api/users.api";
import { BUS_STATUS, TABS } from "@/components/admin/transport/constants";
import { formatDate, formatTime, getStatusBadge } from "@/components/admin/transport/utils";
import BusModal from "@/components/admin/transport/BusModal";
import RouteModal from "@/components/admin/transport/RouteModal";
import BusStopModal from "@/components/admin/transport/BusStopModal";
import BusStudentModal from "@/components/admin/transport/BusStudentModal";
import AttendanceModal from "@/components/admin/transport/AttendanceModal";
import DetailsModal from "@/components/admin/transport/DetailsModal";


/**
 * Renders the transport component.
 */
const Transport = () => {
  const [activeTab, setActiveTab] = useState("buses");
  
  // Data States
  const [buses, setBuses] = useState([]);
  const [routes, setRoutes] = useState([]);
  const [busStops, setBusStops] = useState([]);
  const [busStudents, setBusStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [students, setStudents] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  
  // Search & Filters
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterDate, setFilterDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  
  // Selection
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  
  // Delete
  const [deletingItem, setDeletingItem] = useState(null);
  const [deleteType, setDeleteType] = useState(null);
  
  // Modals
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [modalType, setModalType] = useState("bus");
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  
  // Form Data
  const [formData, setFormData] = useState({});
  
  const itemsPerPage = 10;

  const showToast = useCallback((message, type) => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const fetchTransportData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [busesRes, routesRes, busStopsRes, busStudentsRes, attendanceRes, studentsRes] = await Promise.all([
        transportEndpoints.fetchBuses(),
        transportEndpoints.fetchRoutes(),
        transportEndpoints.fetchBusStops(),
        transportEndpoints.fetchBusStudents(),
        transportEndpoints.fetchTransportAttendance(),
        usersEndpoints.fetchStudents(),
      ]);

      setBuses(busesRes.data?.results || busesRes.data || []);
      setRoutes(routesRes.data?.results || routesRes.data || []);
      setBusStops(busStopsRes.data?.results || busStopsRes.data || []);
      setBusStudents(busStudentsRes.data?.results || busStudentsRes.data || []);
      setAttendance(attendanceRes.data?.results || attendanceRes.data || []);
      setStudents(studentsRes.data?.results || studentsRes.data || []);
    } catch (error) {
      console.error("Failed to fetch transport data:", error);
      if (error.response?.status === 401) {
        setError("Authentication failed. Please login again.");
      } else if (error.response?.status === 404) {
        setError("Transport endpoint not found.");
      } else {
        setError(error.response?.data?.detail || "Failed to load transport data");
      }
      setBuses([]);
      setRoutes([]);
      setBusStops([]);
      setBusStudents([]);
      setAttendance([]);
      setStudents([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchTransportData();
  }, [fetchTransportData]);

  const getRouteName = useCallback((routeId) => {
    if (!routeId) return "—";
    const route = routes.find(r => r.id === routeId);
    return route?.name || "—";
  }, [routes]);

  const getBusNo = useCallback((busId) => {
    if (!busId) return "—";
    const bus = buses.find(b => b.id === busId);
    return bus?.bus_no || "—";
  }, [buses]);

  const getStudentName = useCallback((studentId) => {
    if (!studentId) return "—";
    const student = students.find(s => s.id === studentId);
    return student?.name || student?.full_name || "—";
  }, [students]);

  const getStopName = useCallback((stopId) => {
    if (!stopId) return "—";
    const stop = busStops.find(s => s.id === stopId);
    return stop?.name || "—";
  }, [busStops]);

  const filteredBuses = useMemo(() => {
    return buses.filter(bus => {
      if (filterStatus !== "all" && bus.status !== filterStatus) return false;
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      return (bus.bus_no?.toLowerCase() || "").includes(search) ||
             (bus.capacity?.toString() || "").includes(search) ||
             (bus.status?.toLowerCase() || "").includes(search);
    });
  }, [buses, debouncedSearchTerm, filterStatus]);

  const filteredRoutes = useMemo(() => {
    return routes.filter(route => {
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      return (route.name?.toLowerCase() || "").includes(search) ||
             (route.description?.toLowerCase() || "").includes(search) ||
             (route.start_point?.toLowerCase() || "").includes(search) ||
             (route.end_point?.toLowerCase() || "").includes(search);
    });
  }, [routes, debouncedSearchTerm]);

  const filteredBusStops = useMemo(() => {
    return busStops.filter(stop => {
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      return (stop.name?.toLowerCase() || "").includes(search) ||
             getRouteName(stop.route).toLowerCase().includes(search) ||
             (stop.stop_order?.toString() || "").includes(search);
    });
  }, [busStops, debouncedSearchTerm, getRouteName]);

  const filteredBusStudents = useMemo(() => {
    return busStudents.filter(bs => {
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      return getBusNo(bs.bus).toLowerCase().includes(search) ||
             getStudentName(bs.student).toLowerCase().includes(search) ||
             getStopName(bs.pickup_stop).toLowerCase().includes(search) ||
             getStopName(bs.drop_stop).toLowerCase().includes(search);
    });
  }, [busStudents, debouncedSearchTerm, getBusNo, getStudentName, getStopName]);

  const filteredAttendance = useMemo(() => {
    return attendance.filter(a => {
      if (filterDate && a.date !== filterDate) return false;
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      const busStudent = busStudents.find(bs => bs.id === a.bus_student);
      const studentName = busStudent ? getStudentName(busStudent.student) : "";
      return studentName.toLowerCase().includes(search) ||
             (a.boarded ? "boarded" : "").includes(search) ||
             (a.dropped ? "dropped" : "").includes(search);
    });
  }, [attendance, debouncedSearchTerm, filterDate, busStudents, getStudentName]);

  /**
   * Loads page items.
   */
  const getPageItems = (items) => {
    const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));
    const startIndex = (currentPage - 1) * itemsPerPage;
    return {
      items: items.slice(startIndex, startIndex + itemsPerPage),
      totalPages,
      startIndex,
    };
  };

  const busPage = getPageItems(filteredBuses);
  const routePage = getPageItems(filteredRoutes);
  const busStopPage = getPageItems(filteredBusStops);
  const busStudentPage = getPageItems(filteredBusStudents);
  const attendancePage = getPageItems(filteredAttendance);

  const stats = useMemo(() => {
    const totalBuses = buses.length;
    const activeBuses = buses.filter(b => b.status === "active").length;
    const totalRoutes = routes.length;
    const totalBusStops = busStops.length;
    const totalBusStudents = busStudents.length;
    const todayAttendance = attendance.filter(a => a.date === new Date().toISOString().split('T')[0]).length;
    return { totalBuses, activeBuses, totalRoutes, totalBusStops, totalBusStudents, todayAttendance };
  }, [buses, routes, busStops, busStudents, attendance]);

  
  /**
   * Event handler for save bus.
   */
  const handleSaveBus = async () => {
    if (!formData.bus_no || !formData.capacity) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        bus_no: formData.bus_no,
        capacity: Number(formData.capacity),
        status: formData.status || "active",
      };

      if (modalMode === "edit" && selectedItem) {
        const response = await transportEndpoints.updateBusesById(selectedItem.id, payload);
        setBuses(buses.map(b => b.id === selectedItem.id ? { ...b, ...response.data } : b));
        showToast("Bus updated successfully", "success");
      } else {
        const response = await transportEndpoints.createBuses(payload);
        setBuses([response.data, ...buses]);
        showToast("Bus added successfully", "success");
      }
      setModalOpen(false);
      setFormData({});
      setSelectedItem(null);
    } catch (error) {
      console.error("Failed to save bus:", error);
      showToast(error.response?.data?.detail || "Failed to save bus", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for delete bus.
   */
  const handleDeleteBus = async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      await transportEndpoints.removeBusesById(deletingItem.id);
      setBuses(prev => prev.filter(item => item.id !== deletingItem.id));
      showToast("Bus deleted successfully", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete bus:", error);
      showToast(error.response?.data?.detail || "Failed to delete bus", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for save route.
   */
  const handleSaveRoute = async () => {
    if (!formData.name) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: formData.name,
        description: formData.description || "",
        start_point: formData.start_point || "",
        end_point: formData.end_point || "",
      };

      if (modalMode === "edit" && selectedItem) {
        const response = await transportEndpoints.updateRoutesById(selectedItem.id, payload);
        setRoutes(routes.map(r => r.id === selectedItem.id ? { ...r, ...response.data } : r));
        showToast("Route updated successfully", "success");
      } else {
        const response = await transportEndpoints.createRoutes(payload);
        setRoutes([response.data, ...routes]);
        showToast("Route added successfully", "success");
      }
      setModalOpen(false);
      setFormData({});
      setSelectedItem(null);
    } catch (error) {
      console.error("Failed to save route:", error);
      showToast(error.response?.data?.detail || "Failed to save route", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for delete route.
   */
  const handleDeleteRoute = async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      await transportEndpoints.removeRoutesById(deletingItem.id);
      setRoutes(prev => prev.filter(item => item.id !== deletingItem.id));
      showToast("Route deleted successfully", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete route:", error);
      showToast(error.response?.data?.detail || "Failed to delete route", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for save bus stop.
   */
  const handleSaveBusStop = async () => {
    if (!formData.route || !formData.name || !formData.stop_order) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        route: Number(formData.route),
        name: formData.name,
        stop_order: Number(formData.stop_order),
      };

      if (modalMode === "edit" && selectedItem) {
        const response = await transportEndpoints.updateBusStopsById(selectedItem.id, payload);
        setBusStops(busStops.map(s => s.id === selectedItem.id ? { ...s, ...response.data } : s));
        showToast("Bus stop updated successfully", "success");
      } else {
        const response = await transportEndpoints.createBusStops(payload);
        setBusStops([response.data, ...busStops]);
        showToast("Bus stop added successfully", "success");
      }
      setModalOpen(false);
      setFormData({});
      setSelectedItem(null);
    } catch (error) {
      console.error("Failed to save bus stop:", error);
      showToast(error.response?.data?.detail || "Failed to save bus stop", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for delete bus stop.
   */
  const handleDeleteBusStop = async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      await transportEndpoints.removeBusStopsById(deletingItem.id);
      setBusStops(prev => prev.filter(item => item.id !== deletingItem.id));
      showToast("Bus stop deleted successfully", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete bus stop:", error);
      showToast(error.response?.data?.detail || "Failed to delete bus stop", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for save bus student.
   */
  const handleSaveBusStudent = async () => {
    if (!formData.bus || !formData.student) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        bus: Number(formData.bus),
        student: Number(formData.student),
        pickup_stop: formData.pickup_stop ? Number(formData.pickup_stop) : null,
        drop_stop: formData.drop_stop ? Number(formData.drop_stop) : null,
      };

      if (modalMode === "edit" && selectedItem) {
        const response = await transportEndpoints.updateBusStudentsById(selectedItem.id, payload);
        setBusStudents(busStudents.map(bs => bs.id === selectedItem.id ? { ...bs, ...response.data } : bs));
        showToast("Bus student updated successfully", "success");
      } else {
        const response = await transportEndpoints.createBusStudents(payload);
        setBusStudents([response.data, ...busStudents]);
        showToast("Student assigned to bus successfully", "success");
      }
      setModalOpen(false);
      setFormData({});
      setSelectedItem(null);
    } catch (error) {
      console.error("Failed to save bus student:", error);
      showToast(error.response?.data?.detail || "Failed to save bus student", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for delete bus student.
   */
  const handleDeleteBusStudent = async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      await transportEndpoints.removeBusStudentsById(deletingItem.id);
      setBusStudents(prev => prev.filter(item => item.id !== deletingItem.id));
      showToast("Bus student removed successfully", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete bus student:", error);
      showToast(error.response?.data?.detail || "Failed to delete bus student", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for save attendance.
   */
  const handleSaveAttendance = async () => {
    if (!formData.bus_student || !formData.date) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        bus_student: Number(formData.bus_student),
        date: formData.date,
        boarded: formData.boarded || false,
        dropped: formData.dropped || false,
        boarding_time: formData.boarding_time || null,
      };

      if (modalMode === "edit" && selectedItem) {
        const response = await transportEndpoints.updateTransportAttendanceById(selectedItem.id, payload);
        setAttendance(attendance.map(a => a.id === selectedItem.id ? { ...a, ...response.data } : a));
        showToast("Attendance updated successfully", "success");
      } else {
        const response = await transportEndpoints.createTransportAttendance(payload);
        setAttendance([response.data, ...attendance]);
        showToast("Attendance added successfully", "success");
      }
      setModalOpen(false);
      setFormData({});
      setSelectedItem(null);
    } catch (error) {
      console.error("Failed to save attendance:", error);
      showToast(error.response?.data?.detail || "Failed to save attendance", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Event handler for delete attendance.
   */
  const handleDeleteAttendance = async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      await transportEndpoints.removeTransportAttendanceById(deletingItem.id);
      setAttendance(prev => prev.filter(item => item.id !== deletingItem.id));
      showToast("Attendance deleted successfully", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete attendance:", error);
      showToast(error.response?.data?.detail || "Failed to delete attendance", "error");
    } finally {
      setSaving(false);
    }
  };

  /**
   * Helper that handles open modal.
   */
  const openModal = (type, mode, item = null) => {
    setModalType(type);
    setModalMode(mode);
    setSelectedItem(item);
    
    let initialFormData = {};
    
    if (type === "bus") {
      initialFormData = { bus_no: "", capacity: "", status: "active" };
    } else if (type === "route") {
      initialFormData = { name: "", description: "", start_point: "", end_point: "" };
    } else if (type === "bus-stop") {
      initialFormData = { route: "", name: "", stop_order: "" };
    } else if (type === "bus-student") {
      initialFormData = { bus: "", student: "", pickup_stop: "", drop_stop: "" };
    } else if (type === "attendance") {
      initialFormData = { bus_student: "", date: "", boarded: false, dropped: false, boarding_time: "" };
    }
    
    if (item && mode === "edit") {
      setFormData({ ...item });
    } else {
      setFormData(initialFormData);
    }
    
    setModalOpen(true);
  };

  /**
   * Event handler for refresh.
   */
  const handleRefresh = async () => {
    setRefreshing(true);
    await fetchTransportData();
    showToast("Transport data refreshed", "success");
  };

  if (loading) {
    return (
      <FadeIn>
        <div className="min-h-screen bg-gray-50 p-3 sm:p-4 lg:p-6">
          <PageHeader title="Transport" subtitle="Manage school transport" />
          <div className="flex flex-col items-center justify-center h-64 sm:h-96">
            <div className="animate-spin rounded-full h-12 w-12 sm:h-16 sm:w-16 border-4 border-blue-100 border-t-blue-600"></div>
            <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-gray-500 font-medium">Loading transport data...</p>
          </div>
        </div>
      </FadeIn>
    );
  }

  return (
    <FadeIn>
      <div className="min-h-screen bg-gray-50 p-3 sm:p-4 lg:p-6">
        <PageHeader 
          title="Transport" 
          subtitle={`Manage buses, routes, bus stops, and attendance${buses.length > 0 ? ` — ${buses.length} buses, ${routes.length} routes, ${busStops.length} stops` : ""}`}
          actions={
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleRefresh} 
                disabled={refreshing}
                className="min-h-[36px] sm:min-h-[40px]"
              >
                <RefreshCw className={`w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 ${refreshing ? "animate-spin" : ""}`} />
                <span className="hidden xs:inline">Refresh</span>
              </Button>
              <Button 
                variant="primary" 
                size="sm"
                onClick={() => {
                  if (activeTab === "buses") openModal("bus", "add");
                  else if (activeTab === "routes") openModal("route", "add");
                  else if (activeTab === "bus-stops") openModal("bus-stop", "add");
                  else if (activeTab === "bus-students") openModal("bus-student", "add");
                  else if (activeTab === "attendance") openModal("attendance", "add");
                }}
                className="min-h-[36px] sm:min-h-[40px]"
              >
                <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
                <span className="hidden xs:inline">
                  {activeTab === "buses" ? "Add Bus" : 
                   activeTab === "routes" ? "Add Route" : 
                   activeTab === "bus-stops" ? "Add Bus Stop" :
                   activeTab === "bus-students" ? "Assign Student" : "Add Attendance"}
                </span>
                <span className="xs:hidden">Add</span>
              </Button>
            </div>
          }
        />

        {error && (
          <div className="bg-amber-50 border border-amber-100 rounded-xl p-3 sm:p-4">
            <div className="flex items-start gap-2 sm:gap-3">
              <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-amber-700">Error loading transport</p>
                <p className="text-xs sm:text-sm text-amber-600">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards*/}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          <Card className="p-3 sm:p-4 border-l-4 border-l-blue-500">
            <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider">Total Buses</p>
            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800">{stats.totalBuses}</p>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">{stats.activeBuses} active</p>
          </Card>
          <Card className="p-3 sm:p-4 border-l-4 border-l-emerald-500">
            <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider">Active Buses</p>
            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-emerald-600">{stats.activeBuses}</p>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">In operation</p>
          </Card>
          <Card className="p-3 sm:p-4 border-l-4 border-l-purple-500">
            <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider">Total Routes</p>
            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-purple-600">{stats.totalRoutes}</p>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">Active routes</p>
          </Card>
          <Card className="p-3 sm:p-4 border-l-4 border-l-amber-500">
            <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider">Bus Stops</p>
            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-amber-600">{stats.totalBusStops}</p>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">Total stops</p>
          </Card>
          <Card className="p-3 sm:p-4 border-l-4 border-l-cyan-500">
            <p className="text-[10px] sm:text-xs font-medium text-gray-500 uppercase tracking-wider">Students</p>
            <p className="text-lg sm:text-xl lg:text-2xl font-bold text-cyan-600">{stats.totalBusStudents}</p>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-0.5 sm:mt-1">Assigned to buses</p>
          </Card>
        </div>

        {/* Tabs*/}
        <div className="border-b border-gray-200 overflow-x-auto">
          <nav className="flex gap-0.5 sm:gap-1 -mb-px min-w-max" aria-label="Tabs">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setCurrentPage(1); }}
                  className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden xs:inline">{tab.label}</span>
                  <span className="xs:hidden">{tab.label.split(" ")[0]}</span>
                  {tab.id === "buses" && buses.length > 0 && (
                    <span className="ml-0.5 sm:ml-1 bg-gray-100 text-gray-600 text-[9px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">{buses.length}</span>
                  )}
                  {tab.id === "routes" && routes.length > 0 && (
                    <span className="ml-0.5 sm:ml-1 bg-gray-100 text-gray-600 text-[9px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">{routes.length}</span>
                  )}
                  {tab.id === "bus-stops" && busStops.length > 0 && (
                    <span className="ml-0.5 sm:ml-1 bg-gray-100 text-gray-600 text-[9px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">{busStops.length}</span>
                  )}
                  {tab.id === "bus-students" && busStudents.length > 0 && (
                    <span className="ml-0.5 sm:ml-1 bg-gray-100 text-gray-600 text-[9px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">{busStudents.length}</span>
                  )}
                  {tab.id === "attendance" && attendance.length > 0 && (
                    <span className="ml-0.5 sm:ml-1 bg-gray-100 text-gray-600 text-[9px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">{attendance.length}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* ─── Tab Content*/}
        <Card className="overflow-hidden shadow-sm border border-gray-100">
          {/* ─── Search & Filters*/}
          <div className="p-3 sm:p-4 border-b border-gray-100 bg-gray-50/60">
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder={
                    activeTab === "buses" ? "Search by bus number or status..." :
                    activeTab === "routes" ? "Search by name, start or end point..." :
                    activeTab === "bus-stops" ? "Search by stop name or route..." :
                    activeTab === "bus-students" ? "Search by bus, student or stop..." :
                    "Search by student or status..."
                  }
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-1.5 sm:py-2.5 bg-white border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm sm:text-base"
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {activeTab === "buses" && (
                  <>
                    <select 
                      value={filterStatus} 
                      onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }} 
                      className="px-2.5 sm:px-4 py-1.5 sm:py-2.5 bg-white border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-xs sm:text-sm min-h-[36px] sm:min-h-[42px]"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="maintenance">Maintenance</option>
                      <option value="inactive">Inactive</option>
                    </select>
                    {filterStatus !== "all" && (
                      <button onClick={() => { setFilterStatus("all"); setCurrentPage(1); }} className="px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-lg sm:rounded-xl hover:bg-gray-50 transition-all flex items-center gap-1 min-h-[36px] sm:min-h-[42px]">
                        <X className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> <span className="hidden xs:inline">Clear</span>
                      </button>
                    )}
                  </>
                )}
                {activeTab === "attendance" && (
                  <>
                    <input
                      type="date"
                      value={filterDate}
                      onChange={(e) => { setFilterDate(e.target.value); setCurrentPage(1); }}
                      className="px-2.5 sm:px-4 py-1.5 sm:py-2.5 bg-white border border-gray-200 rounded-lg sm:rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-xs sm:text-sm min-h-[36px] sm:min-h-[42px]"
                    />
                    {filterDate && (
                      <button onClick={() => { setFilterDate(""); setCurrentPage(1); }} className="px-2.5 sm:px-4 py-1.5 sm:py-2.5 text-xs sm:text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-lg sm:rounded-xl hover:bg-gray-50 transition-all flex items-center gap-1 min-h-[36px] sm:min-h-[42px]">
                        <X className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> <span className="hidden xs:inline">Clear</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* ─── Buses Tab*/}
          {activeTab === "buses" && (
            <div className="overflow-x-auto">
              {buses.length === 0 ? (
                <EmptyState icon={Bus} title="No Buses Found" description="Add a bus to get started." />
              ) : (
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-100">
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Bus Number</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden xs:table-cell">Capacity</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Created</th>
                      <th className="text-right px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {busPage.items.map((bus) => (
                      <tr key={bus.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 font-medium text-gray-900 text-sm sm:text-base">{bus.bus_no || "—"}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm sm:text-base hidden xs:table-cell">{bus.capacity || 0}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5">{getStatusBadge(bus.status, BUS_STATUS)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-600 text-sm hidden md:table-cell">{formatDate(bus.created_at)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-right">
                          <div className="flex items-center justify-end gap-0.5 sm:gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => { setSelectedItem(bus); setSelectedType("bus"); setDetailsModalOpen(true); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View details">
                              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                            <button onClick={() => openModal("bus", "edit", bus)} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit">
                              <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                            <button onClick={() => { setDeletingItem(bus); setDeleteType("bus"); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete">
                              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {buses.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={busPage.totalPages} startIndex={busPage.startIndex} itemsShown={busPage.items.length} totalItems={filteredBuses.length} onPageChange={setCurrentPage} />
              )}
            </div>
          )}

          {/* ─── Routes Tab*/}
          {activeTab === "routes" && (
            <div className="overflow-x-auto">
              {routes.length === 0 ? (
                <EmptyState icon={MapPin} title="No Routes Found" description="Add a route to get started." />
              ) : (
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-100">
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Route Name</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Start Point</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">End Point</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Created</th>
                      <th className="text-right px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {routePage.items.map((route) => (
                      <tr key={route.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 font-medium text-gray-900 text-sm sm:text-base">{route.name || "—"}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm hidden sm:table-cell">{route.start_point || "—"}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm hidden md:table-cell">{route.end_point || "—"}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-600 text-sm hidden lg:table-cell">{formatDate(route.created_at)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-right">
                          <div className="flex items-center justify-end gap-0.5 sm:gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => { setSelectedItem(route); setSelectedType("route"); setDetailsModalOpen(true); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View details">
                              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                            <button onClick={() => openModal("route", "edit", route)} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit">
                              <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                            <button onClick={() => { setDeletingItem(route); setDeleteType("route"); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete">
                              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {routes.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={routePage.totalPages} startIndex={routePage.startIndex} itemsShown={routePage.items.length} totalItems={filteredRoutes.length} onPageChange={setCurrentPage} />
              )}
            </div>
          )}

          {/* ─── Bus Stops Tab*/}
          {activeTab === "bus-stops" && (
            <div className="overflow-x-auto">
              {busStops.length === 0 ? (
                <EmptyState icon={StopCircle} title="No Bus Stops Found" description="Add a bus stop to get started." />
              ) : (
                <table className="w-full min-w-[500px]">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-100">
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Stop Name</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Route</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Order</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Created</th>
                      <th className="text-right px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {busStopPage.items.map((stop) => (
                      <tr key={stop.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 font-medium text-gray-900 text-sm sm:text-base">{stop.name || "—"}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm hidden sm:table-cell">{getRouteName(stop.route)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm">{stop.stop_order || 0}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-600 text-sm hidden md:table-cell">{formatDate(stop.created_at)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-right">
                          <div className="flex items-center justify-end gap-0.5 sm:gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => { setSelectedItem(stop); setSelectedType("bus-stop"); setDetailsModalOpen(true); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View details">
                              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                            <button onClick={() => openModal("bus-stop", "edit", stop)} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit">
                              <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                            <button onClick={() => { setDeletingItem(stop); setDeleteType("bus-stop"); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete">
                              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {busStops.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={busStopPage.totalPages} startIndex={busStopPage.startIndex} itemsShown={busStopPage.items.length} totalItems={filteredBusStops.length} onPageChange={setCurrentPage} />
              )}
            </div>
          )}

          {/* ─── Bus Students Tab*/}
          {activeTab === "bus-students" && (
            <div className="overflow-x-auto">
              {busStudents.length === 0 ? (
                <EmptyState icon={Users} title="No Students Assigned to Buses" description="Assign a student to a bus to get started." />
              ) : (
                <table className="w-full min-w-[600px]">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-100">
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Bus</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">Pickup Stop</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Drop Stop</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Created</th>
                      <th className="text-right px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {busStudentPage.items.map((bs) => (
                      <tr key={bs.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 font-medium text-gray-900 text-sm sm:text-base">{getBusNo(bs.bus)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px]">{getStudentName(bs.student)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm hidden sm:table-cell">{getStopName(bs.pickup_stop)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm hidden md:table-cell">{getStopName(bs.drop_stop)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-600 text-sm hidden lg:table-cell">{formatDate(bs.created_at)}</td>
                        <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-right">
                          <div className="flex items-center justify-end gap-0.5 sm:gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                            <button onClick={() => { setSelectedItem(bs); setSelectedType("bus-student"); setDetailsModalOpen(true); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View details">
                              <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                            <button onClick={() => openModal("bus-student", "edit", bs)} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit">
                              <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                            <button onClick={() => { setDeletingItem(bs); setDeleteType("bus-student"); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete">
                              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {busStudents.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={busStudentPage.totalPages} startIndex={busStudentPage.startIndex} itemsShown={busStudentPage.items.length} totalItems={filteredBusStudents.length} onPageChange={setCurrentPage} />
              )}
            </div>
          )}

          {/* ─── Attendance Tab*/}
          {activeTab === "attendance" && (
            <div className="overflow-x-auto">
              {attendance.length === 0 ? (
                <EmptyState icon={CalendarDays} title="No Attendance Records Found" description="Add transport attendance to get started." />
              ) : (
                <table className="w-full min-w-[700px]">
                  <thead>
                    <tr className="bg-gray-50/80 border-b border-gray-100">
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Boarded</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden xs:table-cell">Dropped</th>
                      <th className="text-left px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Boarding Time</th>
                      <th className="text-right px-3 sm:px-4 py-2.5 sm:py-3.5 text-[10px] sm:text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {attendancePage.items.map((a) => {
                      const busStudent = busStudents.find(bs => bs.id === a.bus_student);
                      const studentName = busStudent ? getStudentName(busStudent.student) : "—";
                      return (
                        <tr key={a.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                          <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 font-medium text-gray-900 text-sm sm:text-base truncate max-w-[80px] sm:max-w-[120px]">{studentName}</td>
                          <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm">{formatDate(a.date)}</td>
                          <td className="px-3 sm:px-4 py-2.5 sm:py-3.5">
                            {a.boarded ? (
                              <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] sm:text-xs">Yes</Badge>
                            ) : (
                              <Badge className="bg-red-50 text-red-700 border-red-200 text-[10px] sm:text-xs">No</Badge>
                            )}
                          </td>
                          <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 hidden xs:table-cell">
                            {a.dropped ? (
                              <Badge className="bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] sm:text-xs">Yes</Badge>
                            ) : (
                              <Badge className="bg-red-50 text-red-700 border-red-200 text-[10px] sm:text-xs">No</Badge>
                            )}
                          </td>
                          <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-gray-700 text-sm hidden md:table-cell">{formatTime(a.boarding_time)}</td>
                          <td className="px-3 sm:px-4 py-2.5 sm:py-3.5 text-right">
                            <div className="flex items-center justify-end gap-0.5 sm:gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                              <button onClick={() => { setSelectedItem(a); setSelectedType("attendance"); setDetailsModalOpen(true); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View details">
                                <Eye className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                              <button onClick={() => openModal("attendance", "edit", a)} className="p-1.5 sm:p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit">
                                <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                              <button onClick={() => { setDeletingItem(a); setDeleteType("attendance"); }} className="p-1.5 sm:p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete">
                                <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              )}
              {attendance.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={attendancePage.totalPages} startIndex={attendancePage.startIndex} itemsShown={attendancePage.items.length} totalItems={filteredAttendance.length} onPageChange={setCurrentPage} />
              )}
            </div>
          )}
        </Card>

        {/* ─── Modals*/}
        
        {/* Bus Modal*/}
        {modalOpen && modalType === "bus" && (
          <BusModal
            isOpen={modalOpen}
            onClose={() => { setModalOpen(false); setSelectedItem(null); }}
            mode={modalMode}
            formData={formData}
            setFormData={setFormData}
            onSave={handleSaveBus}
            loading={saving}
          />
        )}

        {/* Route Modal*/}
        {modalOpen && modalType === "route" && (
          <RouteModal
            isOpen={modalOpen}
            onClose={() => { setModalOpen(false); setSelectedItem(null); }}
            mode={modalMode}
            formData={formData}
            setFormData={setFormData}
            onSave={handleSaveRoute}
            loading={saving}
          />
        )}

        {/* Bus Stop Modal*/}
        {modalOpen && modalType === "bus-stop" && (
          <BusStopModal
            isOpen={modalOpen}
            onClose={() => { setModalOpen(false); setSelectedItem(null); }}
            mode={modalMode}
            formData={formData}
            setFormData={setFormData}
            onSave={handleSaveBusStop}
            loading={saving}
            routes={routes}
          />
        )}

        {/* Bus Student Modal*/}
        {modalOpen && modalType === "bus-student" && (
          <BusStudentModal
            isOpen={modalOpen}
            onClose={() => { setModalOpen(false); setSelectedItem(null); }}
            mode={modalMode}
            formData={formData}
            setFormData={setFormData}
            onSave={handleSaveBusStudent}
            loading={saving}
            buses={buses}
            busStops={busStops}
            students={students}
          />
        )}

        {/* Attendance Modal*/}
        {modalOpen && modalType === "attendance" && (
          <AttendanceModal
            isOpen={modalOpen}
            onClose={() => { setModalOpen(false); setSelectedItem(null); }}
            mode={modalMode}
            formData={formData}
            setFormData={setFormData}
            onSave={handleSaveAttendance}
            loading={saving}
            busStudents={busStudents}
          />
        )}

        {/* Details Modal*/}
        <DetailsModal
          isOpen={detailsModalOpen}
          onClose={() => { setDetailsModalOpen(false); setSelectedItem(null); }}
          data={selectedItem}
          type={selectedType}
        />

        {/* ─── Confirm Dialogs*/}
        {deletingItem && deleteType === "bus" && (
          <ConfirmDialog open={true} title="Delete Bus" message={`Are you sure you want to delete "${deletingItem.bus_no}"? This action cannot be undone.`} confirmLabel="Delete" onConfirm={handleDeleteBus} onCancel={() => setDeletingItem(null)} loading={saving} />
        )}

        {deletingItem && deleteType === "route" && (
          <ConfirmDialog open={true} title="Delete Route" message={`Are you sure you want to delete "${deletingItem.name}"? This action cannot be undone.`} confirmLabel="Delete" onConfirm={handleDeleteRoute} onCancel={() => setDeletingItem(null)} loading={saving} />
        )}

        {deletingItem && deleteType === "bus-stop" && (
          <ConfirmDialog open={true} title="Delete Bus Stop" message={`Are you sure you want to delete "${deletingItem.name}"? This action cannot be undone.`} confirmLabel="Delete" onConfirm={handleDeleteBusStop} onCancel={() => setDeletingItem(null)} loading={saving} />
        )}

        {deletingItem && deleteType === "bus-student" && (
          <ConfirmDialog open={true} title="Remove Student from Bus" message={`Are you sure you want to remove this student from the bus? This action cannot be undone.`} confirmLabel="Remove" onConfirm={handleDeleteBusStudent} onCancel={() => setDeletingItem(null)} loading={saving} />
        )}

        {deletingItem && deleteType === "attendance" && (
          <ConfirmDialog open={true} title="Delete Attendance Record" message={`Are you sure you want to delete this attendance record? This action cannot be undone.`} confirmLabel="Delete" onConfirm={handleDeleteAttendance} onCancel={() => setDeletingItem(null)} loading={saving} />
        )}

        {/* ─── Toast*/}
        {toast && (
          <div className={`fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50 ${
            toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
          } text-white text-sm px-3 sm:px-5 py-2.5 sm:py-3 rounded-lg sm:rounded-xl shadow-xl flex items-center gap-2 max-w-[90%] sm:max-w-md`}>
            {toast.type === "success" && <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />}
            {toast.type === "error" && <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" />}
            <span className="text-xs sm:text-sm">{toast.message}</span>
          </div>
        )}
      </div>
    </FadeIn>
  );
};

export default Transport;