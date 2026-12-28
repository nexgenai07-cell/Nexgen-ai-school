// src/modules/admin/pages/HR.jsx
import { useDebounce } from "@/hooks/useDebounce";
import { EmptyState } from "@/components/shared/ListState";
import { useState, useEffect, useCallback, useMemo } from "react";
import {
  Plus,
  X,
  RefreshCw,
  AlertCircle,
  CheckCircle,
  Edit,
  Trash2,
  Eye,
  Search,
  Building2,
  Users,
  Calendar,
  DollarSign,
  TrendingUp,
  User,
  FileText,
  Award,
} from "lucide-react";
import PageHeader from "@/components/layouts/PageHeader";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { FadeIn } from "@/components/admin/animations/index.jsx";
import Pagination from "@/components/admin/common/TablePagination";
import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import * as hrEndpoints from "@/api/hr.api";
import * as usersEndpoints from "@/api/users.api";
import { LEAVE_TYPES, LEAVE_STATUS, EMPLOYEE_STATUS, TABS } from "@/components/admin/hr/constants";
import { formatDate, formatCurrency } from "@/components/admin/hr/utils";
import DepartmentModal from "@/components/admin/hr/DepartmentModal";
import EmployeeModal from "@/components/admin/hr/EmployeeModal";
import LeaveModal from "@/components/admin/hr/LeaveModal";
import PayrollModal from "@/components/admin/hr/PayrollModal";
import DetailsModal from "@/components/admin/hr/DetailsModal";


const HR = () => {
  const [activeTab, setActiveTab] = useState("departments");
  
  const [departments, setDepartments] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [leaves, setLeaves] = useState([]);
  const [payroll, setPayroll] = useState([]);
  const [users, setUsers] = useState([]);
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterLeaveType, setFilterLeaveType] = useState("all");
  const [filterDepartment, setFilterDepartment] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  
  const [deletingItem, setDeletingItem] = useState(null);
  const [deleteType, setDeleteType] = useState(null);
  
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [modalType, setModalType] = useState("department");
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  
  const [formData, setFormData] = useState({});
  
  const itemsPerPage = 10;

  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [deptsRes, employeesRes, leavesRes, payrollRes, usersRes] = await Promise.all([
        hrEndpoints.fetchDepartments(),
        hrEndpoints.fetchEmployees(),
        hrEndpoints.fetchLeaves(),
        hrEndpoints.fetchPayroll(),
        usersEndpoints.fetchUsers(),
      ]);
      
      setDepartments(deptsRes.data?.results || deptsRes.data || []);
      setEmployees(employeesRes.data?.results || employeesRes.data || []);
      setLeaves(leavesRes.data?.results || leavesRes.data || []);
      setPayroll(payrollRes.data?.results || payrollRes.data || []);
      setUsers(usersRes.data?.results || usersRes.data || []);
    } catch (error) {
      console.error("Failed to fetch HR data:", error);
      if (error.response?.status === 401) {
        setError("Authentication failed. Please login again.");
      } else if (error.response?.status === 404) {
        setError("HR endpoint not found.");
      } else if (error.response?.status === 403) {
        setError("You don't have permission to view HR data.");
      } else {
        setError(error.response?.data?.detail || "Failed to load HR data");
      }
      setDepartments([]);
      setEmployees([]);
      setLeaves([]);
      setPayroll([]);
      setUsers([]);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchData();
    showToast("HR data refreshed", "success");
  }, [fetchData, showToast]);

  const getUserName = useCallback((userId) => {
    if (!userId) return "—";
    const user = users.find(u => u.id === userId);
    return user?.full_name || user?.name || user?.username || "—";
  }, [users]);

  const getUserEmail = useCallback((userId) => {
    if (!userId) return "—";
    const user = users.find(u => u.id === userId);
    return user?.email || "—";
  }, [users]);

  const getDepartmentName = useCallback((deptId) => {
    if (!deptId) return "—";
    const dept = departments.find(d => d.id === deptId);
    return dept?.name || "—";
  }, [departments]);

  const getEmployeeName = useCallback((employeeId) => {
    if (!employeeId) return "—";
    const emp = employees.find(e => e.id === employeeId);
    if (emp) {
      return getUserName(emp.user);
    }
    return "—";
  }, [employees, getUserName]);

  const filteredDepartments = useMemo(() => {
    return departments.filter(dept => {
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      return (dept.name?.toLowerCase() || "").includes(search) ||
             (dept.description?.toLowerCase() || "").includes(search);
    });
  }, [departments, debouncedSearchTerm]);

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      if (filterDepartment !== "all" && emp.department !== parseInt(filterDepartment)) return false;
      if (filterStatus !== "all" && emp.status !== filterStatus) return false;
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      const userName = getUserName(emp.user).toLowerCase();
      const deptName = getDepartmentName(emp.department).toLowerCase();
      return userName.includes(search) ||
             (emp.designation?.toLowerCase() || "").includes(search) ||
             deptName.includes(search);
    });
  }, [employees, debouncedSearchTerm, filterStatus, filterDepartment, getUserName, getDepartmentName]);

  const filteredLeaves = useMemo(() => {
    return leaves.filter(leave => {
      if (filterStatus !== "all" && leave.status !== filterStatus) return false;
      if (filterLeaveType !== "all" && leave.leave_type !== filterLeaveType) return false;
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      const empName = getEmployeeName(leave.employee).toLowerCase();
      return empName.includes(search) ||
             (leave.reason?.toLowerCase() || "").includes(search) ||
             (leave.leave_type?.toLowerCase() || "").includes(search);
    });
  }, [leaves, debouncedSearchTerm, filterStatus, filterLeaveType, getEmployeeName]);

  const filteredPayroll = useMemo(() => {
    return payroll.filter(p => {
      if (!debouncedSearchTerm) return true;
      const search = debouncedSearchTerm.toLowerCase();
      const empName = getEmployeeName(p.employee).toLowerCase();
      return empName.includes(search) ||
             (p.month?.toLowerCase() || "").includes(search);
    });
  }, [payroll, debouncedSearchTerm, getEmployeeName]);

  const getPageItems = (items) => {
    const totalPages = Math.max(1, Math.ceil(items.length / itemsPerPage));
    const startIndex = (currentPage - 1) * itemsPerPage;
    return {
      items: items.slice(startIndex, startIndex + itemsPerPage),
      totalPages,
      startIndex,
    };
  };

  const deptPage = getPageItems(filteredDepartments);
  const empPage = getPageItems(filteredEmployees);
  const leavePage = getPageItems(filteredLeaves);
  const payrollPage = getPageItems(filteredPayroll);

  const stats = useMemo(() => {
    const totalEmployees = employees.length;
    const activeEmployees = employees.filter(e => e.status === "active").length;
    const pendingLeaves = leaves.filter(l => l.status === "pending").length;
    
    const totalPayroll = payroll.reduce((sum, p) => {
      const basic = parseFloat(p.basic_salary) || 0;
      const allowances = parseFloat(p.allowances) || 0;
      const deductions = parseFloat(p.deductions) || 0;
      const netPay = basic + allowances - deductions;
      return sum + netPay;
    }, 0);
    
    return { totalEmployees, activeEmployees, pendingLeaves, totalPayroll };
  }, [employees, leaves, payroll]);

  
  const handleSaveDepartment = useCallback(async () => {
    if (!formData.name) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        name: formData.name.trim(),
        description: formData.description?.trim() || "",
      };

      if (modalMode === "edit" && selectedItem) {
        const response = await hrEndpoints.updateDepartmentsById(selectedItem.id, payload);
        setDepartments(prev => prev.map(d => d.id === selectedItem.id ? { ...d, ...response.data } : d));
        showToast("Department updated successfully", "success");
      } else {
        const response = await hrEndpoints.createDepartments(payload);
        setDepartments(prev => [response.data, ...prev]);
        showToast("Department created successfully", "success");
      }
      setModalOpen(false);
      setFormData({});
      setSelectedItem(null);
    } catch (error) {
      console.error("Failed to save department:", error);
      showToast(error.response?.data?.detail || "Failed to save department", "error");
    } finally {
      setSaving(false);
    }
  }, [formData, modalMode, selectedItem, showToast]);

  const handleSaveEmployee = useCallback(async () => {
    if (!formData.user || !formData.designation || !formData.department || !formData.salary || !formData.join_date) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        user: parseInt(formData.user),
        designation: formData.designation.trim(),
        department: parseInt(formData.department),
        salary: parseFloat(formData.salary),
        join_date: formData.join_date,
        status: formData.status || "active",
        leave_balance: parseInt(formData.leave_balance) || 20,
      };

      if (modalMode === "edit" && selectedItem) {
        const response = await hrEndpoints.updateEmployeesById(selectedItem.id, payload);
        setEmployees(prev => prev.map(e => e.id === selectedItem.id ? { ...e, ...response.data } : e));
        showToast("Employee updated successfully", "success");
      } else {
        const response = await hrEndpoints.createEmployees(payload);
        setEmployees(prev => [response.data, ...prev]);
        showToast("Employee added successfully", "success");
      }
      setModalOpen(false);
      setFormData({});
      setSelectedItem(null);
    } catch (error) {
      console.error("Failed to save employee:", error);
      showToast(error.response?.data?.detail || "Failed to save employee", "error");
    } finally {
      setSaving(false);
    }
  }, [formData, modalMode, selectedItem, showToast]);

  const handleSaveLeave = useCallback(async () => {
    if (!formData.employee || !formData.leave_type || !formData.start_date || !formData.end_date) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        employee: parseInt(formData.employee),
        leave_type: formData.leave_type,
        start_date: formData.start_date,
        end_date: formData.end_date,
        reason: formData.reason?.trim() || "",
        status: formData.status || "pending",
      };

      if (modalMode === "edit" && selectedItem) {
        const response = await hrEndpoints.updateLeavesById(selectedItem.id, payload);
        setLeaves(prev => prev.map(l => l.id === selectedItem.id ? { ...l, ...response.data } : l));
        showToast("Leave updated successfully", "success");
      } else {
        const response = await hrEndpoints.createLeaves(payload);
        setLeaves(prev => [response.data, ...prev]);
        showToast("Leave request created successfully", "success");
      }
      setModalOpen(false);
      setFormData({});
      setSelectedItem(null);
    } catch (error) {
      console.error("Failed to save leave:", error);
      showToast(error.response?.data?.detail || "Failed to save leave", "error");
    } finally {
      setSaving(false);
    }
  }, [formData, modalMode, selectedItem, showToast]);

  const handleSavePayroll = useCallback(async () => {
    if (!formData.employee || !formData.month || !formData.basic_salary) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        employee: parseInt(formData.employee),
        month: formData.month,
        basic_salary: parseFloat(formData.basic_salary) || 0,
        allowances: parseFloat(formData.allowances) || 0,
        deductions: parseFloat(formData.deductions) || 0,
        paid_date: formData.paid_date || null,
      };

      if (modalMode === "edit" && selectedItem) {
        const response = await hrEndpoints.updatePayrollById(selectedItem.id, payload);
        setPayroll(prev => prev.map(p => p.id === selectedItem.id ? { ...p, ...response.data } : p));
        showToast("Payroll updated successfully", "success");
      } else {
        const response = await hrEndpoints.createPayroll(payload);
        setPayroll(prev => [response.data, ...prev]);
        showToast("Payroll created successfully", "success");
      }
      setModalOpen(false);
      setFormData({});
      setSelectedItem(null);
    } catch (error) {
      console.error("Failed to save payroll:", error);
      showToast(error.response?.data?.detail || "Failed to save payroll", "error");
    } finally {
      setSaving(false);
    }
  }, [formData, modalMode, selectedItem, showToast]);

  const handleDeleteDepartment = useCallback(async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      await hrEndpoints.removeDepartmentsById(deletingItem.id);
      setDepartments(prev => prev.filter(item => item.id !== deletingItem.id));
      showToast("Department deleted successfully", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete department:", error);
      showToast(error.response?.data?.detail || "Failed to delete department", "error");
    } finally {
      setSaving(false);
    }
  }, [deletingItem, showToast]);

  const handleDeleteEmployee = useCallback(async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      await hrEndpoints.removeEmployeesById(deletingItem.id);
      setEmployees(prev => prev.filter(item => item.id !== deletingItem.id));
      showToast("Employee deleted successfully", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete employee:", error);
      showToast(error.response?.data?.detail || "Failed to delete employee", "error");
    } finally {
      setSaving(false);
    }
  }, [deletingItem, showToast]);

  const handleDeleteLeave = useCallback(async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      await hrEndpoints.removeLeavesById(deletingItem.id);
      setLeaves(prev => prev.filter(item => item.id !== deletingItem.id));
      showToast("Leave deleted successfully", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete leave:", error);
      showToast(error.response?.data?.detail || "Failed to delete leave", "error");
    } finally {
      setSaving(false);
    }
  }, [deletingItem, showToast]);

  const handleDeletePayroll = useCallback(async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      await hrEndpoints.removePayrollById(deletingItem.id);
      setPayroll(prev => prev.filter(item => item.id !== deletingItem.id));
      showToast("Payroll deleted successfully", "success");
      setDeletingItem(null);
    } catch (error) {
      console.error("Failed to delete payroll:", error);
      showToast(error.response?.data?.detail || "Failed to delete payroll", "error");
    } finally {
      setSaving(false);
    }
  }, [deletingItem, showToast]);

  const openModal = (type, mode, item = null) => {
    setModalType(type);
    setModalMode(mode);
    setSelectedItem(item);
    
    let initialFormData = {};
    
    if (type === "department") {
      initialFormData = { name: "", description: "" };
    } else if (type === "employee") {
      initialFormData = { user: "", designation: "", department: "", salary: "", join_date: "", status: "active", leave_balance: 20 };
    } else if (type === "leave") {
      initialFormData = { employee: "", leave_type: "casual", start_date: "", end_date: "", reason: "", status: "pending" };
    } else if (type === "payroll") {
      initialFormData = { employee: "", month: "", basic_salary: "", allowances: 0, deductions: 0, paid_date: "" };
    }
    
    if (item && mode === "edit") {
      setFormData({ ...item });
    } else {
      setFormData(initialFormData);
    }
    
    setModalOpen(true);
  };


  if (loading) {
    return (
      <FadeIn>
        <div className="space-y-6 md:space-y-8">
          <PageHeader 
            title="Human Resources" 
            subtitle="Manage departments, employees, leaves, and payroll" 
            breadcrumbs={["Admin", "HR"]} 
          />
          <div className="flex flex-col items-center justify-center h-64 md:h-96">
            <div className="animate-spin rounded-full h-12 w-12 md:h-16 md:w-16 border-4 border-blue-100 border-t-blue-600" />
            <p className="mt-4 md:mt-6 text-sm text-gray-500 font-medium">Loading HR data...</p>
          </div>
        </div>
      </FadeIn>
    );
  }

  return (
    <FadeIn>
      <div className="space-y-6 md:space-y-8 px-4 sm:px-6 md:px-8">
        <PageHeader 
          title="Human Resources" 
          subtitle={`Manage departments, employees, leaves, and payroll${employees.length > 0 ? ` — ${employees.length} employees` : ""}`}
          breadcrumbs={["Admin", "HR"]}
          icon={Users}
          action={
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button onClick={handleRefresh} disabled={refreshing} className="hidden sm:inline-flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50">
                <RefreshCw className={`w-3.5 h-3.5 md:w-4 md:h-4 ${refreshing ? "animate-spin" : ""}`} /> Refresh
              </button>
              <button onClick={() => {
                  if (activeTab === "departments") openModal("department", "add");
                  else if (activeTab === "employees") openModal("employee", "add");
                  else if (activeTab === "leaves") openModal("leave", "add");
                  else if (activeTab === "payroll") openModal("payroll", "add");
                }} 
                className="inline-flex items-center gap-1 md:gap-2 px-3 md:px-5 py-1.5 md:py-2 text-xs md:text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/25 transition-all duration-200"
              >
                <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" /> 
                <span className="hidden xs:inline">
                  {activeTab === "departments" ? "Add Department" : 
                   activeTab === "employees" ? "Add Employee" : 
                   activeTab === "leaves" ? "Request Leave" : "Create Payroll"}
                </span>
                <span className="xs:hidden">Add</span>
              </button>
            </div>
          }
        />

        {error && (
          <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-3 md:px-4 py-3 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <p className="font-medium">Error loading HR data</p>
              <p className="text-amber-600 break-words">{error}</p>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <Card className="p-3 md:p-4 border-l-4 border-l-blue-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Total Employees</p>
            <p className="text-xl md:text-2xl font-bold text-gray-800">{stats.totalEmployees}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">All staff members</p>
          </Card>
          <Card className="p-3 md:p-4 border-l-4 border-l-emerald-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Active Employees</p>
            <p className="text-xl md:text-2xl font-bold text-emerald-600">{stats.activeEmployees}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Currently working</p>
          </Card>
          <Card className="p-3 md:p-4 border-l-4 border-l-amber-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Pending Leaves</p>
            <p className="text-xl md:text-2xl font-bold text-amber-600">{stats.pendingLeaves}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Awaiting approval</p>
          </Card>
          <Card className="p-3 md:p-4 border-l-4 border-l-purple-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Total Payroll</p>
            <p className="text-xl md:text-2xl font-bold text-purple-600">{formatCurrency(stats.totalPayroll)}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">This month</p>
          </Card>
        </div>

        {/* Tabs - Responsive */}
        <div className="border-b border-gray-200 overflow-x-auto">
          <nav className="flex gap-0.5 sm:gap-1 -mb-px min-w-max" aria-label="Tabs">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-all duration-200 whitespace-nowrap ${
                    activeTab === tab.id
                      ? "border-blue-600 text-blue-600"
                      : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  <span className="hidden xs:inline">{tab.label}</span>
                  <span className="xs:hidden">{tab.id.charAt(0).toUpperCase()}</span>
                  {tab.id === "departments" && departments.length > 0 && (
                    <span className="ml-0.5 sm:ml-1 bg-gray-100 text-gray-600 text-[8px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">{departments.length}</span>
                  )}
                  {tab.id === "employees" && employees.length > 0 && (
                    <span className="ml-0.5 sm:ml-1 bg-gray-100 text-gray-600 text-[8px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">{employees.length}</span>
                  )}
                  {tab.id === "leaves" && leaves.length > 0 && (
                    <span className="ml-0.5 sm:ml-1 bg-gray-100 text-gray-600 text-[8px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">{leaves.length}</span>
                  )}
                  {tab.id === "payroll" && payroll.length > 0 && (
                    <span className="ml-0.5 sm:ml-1 bg-gray-100 text-gray-600 text-[8px] sm:text-xs px-1.5 sm:px-2 py-0.5 rounded-full">{payroll.length}</span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* ─── Tab Content ────────────────────────────────────────────────── */}
        <Card className="p-0 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
          {/* ─── Search & Filters ────────────────────────────────────────── */}
          <div className="p-3 sm:p-4 md:p-6 border-b border-gray-100 bg-gray-50/60">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder={
                      activeTab === "departments" ? "Search departments..." :
                      activeTab === "employees" ? "Search by name, designation, or department..." :
                      activeTab === "leaves" ? "Search by employee or reason..." :
                      "Search by employee or month..."
                    }
                    value={searchTerm}
                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                    className="w-full pl-9 md:pl-10 pr-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-xs md:text-sm"
                  />
                  {searchTerm && (
                    <button onClick={() => setSearchTerm("")} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors">
                      <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
                    </button>
                  )}
                </div>
                <div className="flex gap-2 flex-wrap">
                  {activeTab === "employees" && (
                    <>
                      <select value={filterDepartment} onChange={(e) => { setFilterDepartment(e.target.value); setCurrentPage(1); }} className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-xs md:text-sm min-w-[120px]">
                        <option value="all">All Depts</option>
                        {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                      </select>
                      <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }} className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-xs md:text-sm min-w-[100px]">
                        <option value="all">All Status</option>
                        {Object.entries(EMPLOYEE_STATUS).map(([key, val]) => <option key={key} value={key}>{val.label}</option>)}
                      </select>
                      {(filterDepartment !== "all" || filterStatus !== "all") && (
                        <button onClick={() => { setFilterDepartment("all"); setFilterStatus("all"); }} className="px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all flex items-center gap-1">
                          <X className="w-3 h-3 md:w-3.5 md:h-3.5" /> Clear
                        </button>
                      )}
                    </>
                  )}
                  {activeTab === "leaves" && (
                    <>
                      <select value={filterStatus} onChange={(e) => { setFilterStatus(e.target.value); setCurrentPage(1); }} className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-xs md:text-sm min-w-[100px]">
                        <option value="all">All Status</option>
                        {Object.entries(LEAVE_STATUS).map(([key, val]) => <option key={key} value={key}>{val.label}</option>)}
                      </select>
                      <select value={filterLeaveType} onChange={(e) => { setFilterLeaveType(e.target.value); setCurrentPage(1); }} className="flex-1 sm:flex-none px-3 md:px-4 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all text-xs md:text-sm min-w-[100px]">
                        <option value="all">All Types</option>
                        {Object.entries(LEAVE_TYPES).map(([key, val]) => <option key={key} value={key}>{val.label}</option>)}
                      </select>
                      {(filterStatus !== "all" || filterLeaveType !== "all") && (
                        <button onClick={() => { setFilterStatus("all"); setFilterLeaveType("all"); }} className="px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all flex items-center gap-1">
                          <X className="w-3 h-3 md:w-3.5 md:h-3.5" /> Clear
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* ─── Departments Tab ───────────────────────────────────────── */}
          {activeTab === "departments" && (
            <div className="overflow-x-auto">
              {departments.length === 0 ? (
                <EmptyState icon={Building2} title="No Departments Found" description="Create a department to get started." />
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="block md:hidden">
                    <div className="divide-y divide-gray-100">
                      {deptPage.items.map((dept) => (
                        <div key={dept.id} className="p-4 hover:bg-blue-50/30 transition-colors">
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                                  <Building2 className="w-5 h-5 text-blue-600" />
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="font-medium text-gray-900 truncate">{dept.name}</p>
                                  <p className="text-xs text-gray-500 truncate">{dept.description || "—"}</p>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-1 ml-2">
                              <button onClick={() => { setSelectedItem(dept); setSelectedType("department"); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View"><Eye className="w-4 h-4" /></button>
                              <button onClick={() => openModal("department", "edit", dept)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit"><Edit className="w-4 h-4" /></button>
                              <button onClick={() => { setDeletingItem(dept); setDeleteType("department"); }} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete"><Trash2 className="w-4 h-4" /></button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50/80 border-b border-gray-100">
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Name</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Created</th>
                          <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {deptPage.items.map((dept) => (
                          <tr key={dept.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                            <td className="px-4 py-3.5 font-medium text-gray-900">{dept.name}</td>
                            <td className="px-4 py-3.5 text-sm text-gray-600 truncate max-w-[200px]">{dept.description || "—"}</td>
                            <td className="px-4 py-3.5 text-sm text-gray-600">{formatDate(dept.created_at)}</td>
                            <td className="px-4 py-3.5 text-right">
                              <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                <button onClick={() => { setSelectedItem(dept); setSelectedType("department"); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View details"><Eye className="w-4 h-4" /></button>
                                <button onClick={() => openModal("department", "edit", dept)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit"><Edit className="w-4 h-4" /></button>
                                <button onClick={() => { setDeletingItem(dept); setDeleteType("department"); }} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete"><Trash2 className="w-4 h-4" /></button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              {departments.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={deptPage.totalPages} startIndex={deptPage.startIndex} itemsShown={deptPage.items.length} totalItems={filteredDepartments.length} onPageChange={setCurrentPage} />
              )}
            </div>
          )}

          {/* ─── Employees Tab ──────────────────────────────────────────── */}
          {activeTab === "employees" && (
            <div className="overflow-x-auto">
              {employees.length === 0 ? (
                <EmptyState icon={Users} title="No Employees Found" description="Add an employee to get started." />
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="block md:hidden">
                    <div className="divide-y divide-gray-100">
                      {empPage.items.map((emp) => {
                        const statusInfo = EMPLOYEE_STATUS[emp.status] || { label: emp.status, color: "bg-gray-50 text-gray-700 border-gray-200" };
                        return (
                          <div key={emp.id} className="p-4 hover:bg-blue-50/30 transition-colors">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                                    <User className="w-5 h-5 text-blue-600" />
                                  </div>
                                  <div className="min-w-0 flex-1">
                                    <p className="font-medium text-gray-900 truncate">{getUserName(emp.user)}</p>
                                    <p className="text-xs text-gray-500 truncate">{emp.designation || "—"}</p>
                                  </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                                  <Badge className={`${statusInfo.color} text-[10px]`}>{statusInfo.label}</Badge>
                                  <span className="text-xs text-gray-500">{getDepartmentName(emp.department)}</span>
                                  <span className="text-xs font-medium text-gray-700">{formatCurrency(emp.salary)}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 ml-2">
                                <button onClick={() => { setSelectedItem(emp); setSelectedType("employee"); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View"><Eye className="w-4 h-4" /></button>
                                <button onClick={() => openModal("employee", "edit", emp)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit"><Edit className="w-4 h-4" /></button>
                                <button onClick={() => { setDeletingItem(emp); setDeleteType("employee"); }} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete"><Trash2 className="w-4 h-4" /></button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50/80 border-b border-gray-100">
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Designation</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Department</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Salary</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {empPage.items.map((emp) => {
                          const statusInfo = EMPLOYEE_STATUS[emp.status] || { label: emp.status, color: "bg-gray-50 text-gray-700 border-gray-200" };
                          return (
                            <tr key={emp.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                              <td className="px-4 py-3.5">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center"><User className="w-4 h-4 text-blue-600" /></div>
                                  <div>
                                    <p className="font-medium text-gray-900 truncate max-w-[120px]">{getUserName(emp.user)}</p>
                                    <p className="text-xs text-gray-400 truncate max-w-[120px]">{getUserEmail(emp.user)}</p>
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-3.5 text-sm text-gray-600 truncate max-w-[120px]">{emp.designation || "—"}</td>
                              <td className="px-4 py-3.5 text-sm text-gray-600 truncate max-w-[120px]">{getDepartmentName(emp.department)}</td>
                              <td className="px-4 py-3.5 text-sm font-medium text-gray-700">{formatCurrency(emp.salary)}</td>
                              <td className="px-4 py-3.5"><Badge className={`${statusInfo.color} text-xs`}>{statusInfo.label}</Badge></td>
                              <td className="px-4 py-3.5 text-right">
                                <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => { setSelectedItem(emp); setSelectedType("employee"); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View details"><Eye className="w-4 h-4" /></button>
                                  <button onClick={() => openModal("employee", "edit", emp)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit"><Edit className="w-4 h-4" /></button>
                                  <button onClick={() => { setDeletingItem(emp); setDeleteType("employee"); }} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete"><Trash2 className="w-4 h-4" /></button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              {employees.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={empPage.totalPages} startIndex={empPage.startIndex} itemsShown={empPage.items.length} totalItems={filteredEmployees.length} onPageChange={setCurrentPage} />
              )}
            </div>
          )}

          {/* ─── Leaves Tab ────────────────────────────────────────────── */}
          {activeTab === "leaves" && (
            <div className="overflow-x-auto">
              {leaves.length === 0 ? (
                <EmptyState icon={Calendar} title="No Leave Records Found" description="Request a leave to get started." />
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="block md:hidden">
                    <div className="divide-y divide-gray-100">
                      {leavePage.items.map((leave) => {
                        const typeInfo = LEAVE_TYPES[leave.leave_type] || { label: leave.leave_type, color: "bg-gray-50 text-gray-700 border-gray-200" };
                        const statusInfo = LEAVE_STATUS[leave.status] || { label: leave.status, color: "bg-gray-50 text-gray-700 border-gray-200" };
                        return (
                          <div key={leave.id} className="p-4 hover:bg-blue-50/30 transition-colors">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-900 truncate">{getEmployeeName(leave.employee)}</p>
                                <div className="flex flex-wrap items-center gap-1.5 mt-1">
                                  <Badge className={`${typeInfo.color} text-[10px]`}>{typeInfo.label}</Badge>
                                  <Badge className={`${statusInfo.color} text-[10px]`}>{statusInfo.label}</Badge>
                                </div>
                                <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                                  <span>{formatDate(leave.start_date)}</span>
                                  <span>→</span>
                                  <span>{formatDate(leave.end_date)}</span>
                                </div>
                                {leave.reason && <p className="text-xs text-gray-500 mt-1 truncate">{leave.reason}</p>}
                              </div>
                              <div className="flex items-center gap-1 ml-2">
                                <button onClick={() => { setSelectedItem(leave); setSelectedType("leave"); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View"><Eye className="w-4 h-4" /></button>
                                <button onClick={() => openModal("leave", "edit", leave)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit"><Edit className="w-4 h-4" /></button>
                                <button onClick={() => { setDeletingItem(leave); setDeleteType("leave"); }} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete"><Trash2 className="w-4 h-4" /></button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50/80 border-b border-gray-100">
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Duration</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                          <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {leavePage.items.map((leave) => {
                          const typeInfo = LEAVE_TYPES[leave.leave_type] || { label: leave.leave_type, color: "bg-gray-50 text-gray-700 border-gray-200" };
                          const statusInfo = LEAVE_STATUS[leave.status] || { label: leave.status, color: "bg-gray-50 text-gray-700 border-gray-200" };
                          return (
                            <tr key={leave.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                              <td className="px-4 py-3.5 font-medium text-gray-900 truncate max-w-[120px]">{getEmployeeName(leave.employee)}</td>
                              <td className="px-4 py-3.5"><Badge className={`${typeInfo.color} text-xs`}>{typeInfo.label}</Badge></td>
                              <td className="px-4 py-3.5">
                                <div className="flex flex-col">
                                  <span className="text-sm text-gray-700">{formatDate(leave.start_date)}</span>
                                  <span className="text-xs text-gray-500">to {formatDate(leave.end_date)}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3.5"><Badge className={`${statusInfo.color} text-xs`}>{statusInfo.label}</Badge></td>
                              <td className="px-4 py-3.5 text-right">
                                <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => { setSelectedItem(leave); setSelectedType("leave"); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View details"><Eye className="w-4 h-4" /></button>
                                  <button onClick={() => openModal("leave", "edit", leave)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit"><Edit className="w-4 h-4" /></button>
                                  <button onClick={() => { setDeletingItem(leave); setDeleteType("leave"); }} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete"><Trash2 className="w-4 h-4" /></button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              {leaves.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={leavePage.totalPages} startIndex={leavePage.startIndex} itemsShown={leavePage.items.length} totalItems={filteredLeaves.length} onPageChange={setCurrentPage} />
              )}
            </div>
          )}

          {/* ─── Payroll Tab ────────────────────────────────────────────── */}
          {activeTab === "payroll" && (
            <div className="overflow-x-auto">
              {payroll.length === 0 ? (
                <EmptyState icon={DollarSign} title="No Payroll Records Found" description="Create a payroll record to get started." />
              ) : (
                <>
                  {/* Mobile Card View */}
                  <div className="block md:hidden">
                    <div className="divide-y divide-gray-100">
                      {payrollPage.items.map((p) => {
                        const basic = parseFloat(p.basic_salary) || 0;
                        const allowances = parseFloat(p.allowances) || 0;
                        const deductions = parseFloat(p.deductions) || 0;
                        const netPay = basic + allowances - deductions;
                        
                        return (
                          <div key={p.id} className="p-4 hover:bg-blue-50/30 transition-colors">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <p className="font-medium text-gray-900 truncate">{getEmployeeName(p.employee)}</p>
                                <div className="flex flex-wrap items-center gap-1.5 mt-1">
                                  <span className="text-xs text-gray-500">{p.month || "—"}</span>
                                  <span className="text-xs font-semibold text-emerald-600">{formatCurrency(netPay)}</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-gray-500">
                                  <span>Basic: {formatCurrency(basic)}</span>
                                  <span>Allow: {formatCurrency(allowances)}</span>
                                  <span>Ded: {formatCurrency(deductions)}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 ml-2">
                                <button onClick={() => { setSelectedItem(p); setSelectedType("payroll"); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View"><Eye className="w-4 h-4" /></button>
                                <button onClick={() => openModal("payroll", "edit", p)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit"><Edit className="w-4 h-4" /></button>
                                <button onClick={() => { setDeletingItem(p); setDeleteType("payroll"); }} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete"><Trash2 className="w-4 h-4" /></button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Desktop Table View */}
                  <div className="hidden md:block">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-gray-50/80 border-b border-gray-100">
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Employee</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Month</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Basic Salary</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Allowances</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Deductions</th>
                          <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Net Pay</th>
                          <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {payrollPage.items.map((p) => {
                          const basic = parseFloat(p.basic_salary) || 0;
                          const allowances = parseFloat(p.allowances) || 0;
                          const deductions = parseFloat(p.deductions) || 0;
                          const netPay = basic + allowances - deductions;
                          
                          return (
                            <tr key={p.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                              <td className="px-4 py-3.5 font-medium text-gray-900 truncate max-w-[120px]">{getEmployeeName(p.employee)}</td>
                              <td className="px-4 py-3.5 text-sm text-gray-600">{p.month || "—"}</td>
                              <td className="px-4 py-3.5 text-sm text-gray-600">{formatCurrency(basic)}</td>
                              <td className="px-4 py-3.5 text-sm text-gray-600">{formatCurrency(allowances)}</td>
                              <td className="px-4 py-3.5 text-sm text-gray-600">{formatCurrency(deductions)}</td>
                              <td className="px-4 py-3.5 text-sm font-semibold text-emerald-600">{formatCurrency(netPay)}</td>
                              <td className="px-4 py-3.5 text-right">
                                <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => { setSelectedItem(p); setSelectedType("payroll"); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View details"><Eye className="w-4 h-4" /></button>
                                  <button onClick={() => openModal("payroll", "edit", p)} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit"><Edit className="w-4 h-4" /></button>
                                  <button onClick={() => { setDeletingItem(p); setDeleteType("payroll"); }} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete"><Trash2 className="w-4 h-4" /></button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
              {payroll.length > 0 && (
                <Pagination currentPage={currentPage} totalPages={payrollPage.totalPages} startIndex={payrollPage.startIndex} itemsShown={payrollPage.items.length} totalItems={filteredPayroll.length} onPageChange={setCurrentPage} />
              )}
            </div>
          )}

          {/* ─── Performance Tab ────────────────────────────────────────── */}
          {activeTab === "performance" && (
            <div className="p-4 sm:p-6">
              <div className="text-center py-8 sm:py-12">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-purple-50 flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-8 h-8 sm:w-10 sm:h-10 text-purple-500" />
                </div>
                <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-2">Performance Analytics</h3>
                <p className="text-sm text-gray-500 max-w-md mx-auto">
                  Performance metrics and analytics will be displayed here using data from 
                  Student Goals, Predictions, Recommendations, and Skill Mapping endpoints.
                </p>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-3xl mx-auto">
                  <Card className="p-3 sm:p-4 border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-blue-50"><Award className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" /></div>
                      <div>
                        <p className="text-[10px] sm:text-xs text-gray-500">Goal Completion</p>
                        <p className="text-base sm:text-lg font-bold text-gray-800">—</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-3 sm:p-4 border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-emerald-50"><TrendingUp className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600" /></div>
                      <div>
                        <p className="text-[10px] sm:text-xs text-gray-500">Avg Performance</p>
                        <p className="text-base sm:text-lg font-bold text-gray-800">—</p>
                      </div>
                    </div>
                  </Card>
                  <Card className="p-3 sm:p-4 border border-gray-200">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-amber-50"><FileText className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" /></div>
                      <div>
                        <p className="text-[10px] sm:text-xs text-gray-500">Skills Acquired</p>
                        <p className="text-base sm:text-lg font-bold text-gray-800">—</p>
                      </div>
                    </div>
                  </Card>
                </div>
                <p className="text-xs sm:text-sm text-gray-400 mt-4 sm:mt-6">
                  Connect to Analytics endpoints to view performance data.
                </p>
              </div>
            </div>
          )}
        </Card>
      </div>

      {/* ─── Modals ──────────────────────────────────────────────────────── */}
      
      {modalOpen && modalType === "department" && (
        <DepartmentModal
          isOpen={modalOpen}
          onClose={() => { setModalOpen(false); setSelectedItem(null); }}
          mode={modalMode}
          formData={formData}
          setFormData={setFormData}
          onSave={handleSaveDepartment}
          loading={saving}
        />
      )}

      {modalOpen && modalType === "employee" && (
        <EmployeeModal
          isOpen={modalOpen}
          onClose={() => { setModalOpen(false); setSelectedItem(null); }}
          mode={modalMode}
          formData={formData}
          setFormData={setFormData}
          onSave={handleSaveEmployee}
          loading={saving}
          departments={departments}
          users={users}
        />
      )}

      {modalOpen && modalType === "leave" && (
        <LeaveModal
          isOpen={modalOpen}
          onClose={() => { setModalOpen(false); setSelectedItem(null); }}
          mode={modalMode}
          formData={formData}
          setFormData={setFormData}
          onSave={handleSaveLeave}
          loading={saving}
          employees={employees}
        />
      )}

      {modalOpen && modalType === "payroll" && (
        <PayrollModal
          isOpen={modalOpen}
          onClose={() => { setModalOpen(false); setSelectedItem(null); }}
          mode={modalMode}
          formData={formData}
          setFormData={setFormData}
          onSave={handleSavePayroll}
          loading={saving}
          employees={employees}
        />
      )}

      <DetailsModal
        isOpen={detailsModalOpen}
        onClose={() => { setDetailsModalOpen(false); setSelectedItem(null); }}
        data={selectedItem}
        type={selectedType}
        employees={employees}
        departments={departments}
        users={users}
      />

      {/* ─── Confirm Dialogs ─────────────────────────────────────────────── */}
      {deletingItem && deleteType === "department" && (
        <ConfirmDialog open={true} title="Delete Department" message={`Are you sure you want to delete "${deletingItem.name}"? This action cannot be undone.`} confirmLabel="Delete" onConfirm={handleDeleteDepartment} onCancel={() => setDeletingItem(null)} loading={saving} />
      )}

      {deletingItem && deleteType === "employee" && (
        <ConfirmDialog open={true} title="Delete Employee" message={`Are you sure you want to delete this employee? This action cannot be undone.`} confirmLabel="Delete" onConfirm={handleDeleteEmployee} onCancel={() => setDeletingItem(null)} loading={saving} />
      )}

      {deletingItem && deleteType === "leave" && (
        <ConfirmDialog open={true} title="Delete Leave" message={`Are you sure you want to delete this leave request? This action cannot be undone.`} confirmLabel="Delete" onConfirm={handleDeleteLeave} onCancel={() => setDeletingItem(null)} loading={saving} />
      )}

      {deletingItem && deleteType === "payroll" && (
        <ConfirmDialog open={true} title="Delete Payroll" message={`Are you sure you want to delete this payroll record? This action cannot be undone.`} confirmLabel="Delete" onConfirm={handleDeletePayroll} onCancel={() => setDeletingItem(null)} loading={saving} />
      )}

      {/* ─── Toast ────────────────────────────────────────────────────────── */}
      {toast && (
        <div className={`fixed bottom-4 md:bottom-6 left-4 right-4 md:left-auto md:right-6 z-50 ${
          toast.type === "success" ? "bg-emerald-600" : 
          toast.type === "error" ? "bg-red-600" : "bg-blue-600"
        } text-white text-xs md:text-sm px-4 md:px-5 py-3 rounded-xl shadow-xl animate-in slide-in-from-bottom-4 duration-300 flex items-center gap-2 max-w-full md:max-w-md`}>
          {toast.type === "success" && <CheckCircle className="w-4 h-4 shrink-0" />}
          {toast.type === "error" && <AlertCircle className="w-4 h-4 shrink-0" />}
          <span className="break-words">{toast.message}</span>
        </div>
      )}
    </FadeIn>
  );
};

export default HR;