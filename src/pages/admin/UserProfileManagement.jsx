// src/modules/admin/pages/UserProfileManagement.jsx
import { useDebounce } from "@/hooks/useDebounce";
import { EmptyState } from "@/components/shared/ListState";
import SchemaForm from "@/components/shared/forms/SchemaForm";
import { userCreateSchema, userEditSchema } from "@/schemas/admin.schema";
import { useState, useEffect, useMemo, useCallback } from "react";
import {
  Users,
  Search,
  Plus,
  Edit,
  Trash2,
  UserX,
  Mail,
  Phone,
  Calendar,
  X,
  User,
  Shield,
  GraduationCap,
  UserCircle,
  Briefcase,
  Clock,
  RefreshCw,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { FadeIn } from "@/components/admin/animations/index.jsx";
import UserDetailModal from "@/components/admin/users/UserDetailModal";
import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import Pagination from "@/components/admin/common/TablePagination";
import adminService from "@/api/roles/admin.api";

const TABS = [
  { label: "All Users", icon: Users, value: "all" },
  { label: "Students", icon: GraduationCap, value: "student" },
  { label: "Teachers", icon: User, value: "teacher" },
  { label: "Parents", icon: UserCircle, value: "parent" },
  { label: "Staff", icon: Briefcase, value: "staff" },
  { label: "Pending", icon: Clock, value: "pending" },
];

const STATUS_BADGE = {
  active: "bg-green-100 text-green-700 border-green-200",
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  inactive: "bg-gray-100 text-gray-700 border-gray-200",
  rejected: "bg-red-100 text-red-700 border-red-200",
};

const STATUS_ICON = {
  active: <CheckCircle className="w-3 h-3" />,
  pending: <Clock className="w-3 h-3" />,
  inactive: <UserX className="w-3 h-3" />,
  rejected: <AlertCircle className="w-3 h-3" />,
};

const ROLE_BADGE = {
  admin: "bg-purple-100 text-purple-700 border-purple-200",
  teacher: "bg-blue-100 text-blue-700 border-blue-200",
  student: "bg-emerald-100 text-emerald-700 border-emerald-200",
  parent: "bg-amber-100 text-amber-700 border-amber-200",
  staff: "bg-gray-100 text-gray-700 border-gray-200",
};

const ROLE_ICON = {
  admin: Shield,
  teacher: User,
  student: GraduationCap,
  parent: UserCircle,
  staff: Briefcase,
};

const ROLE_LABELS = {
  admin: "Admin",
  teacher: "Teacher",
  student: "Student",
  parent: "Parent",
  staff: "Staff",
};

const STATUS_LABELS = {
  active: "Active",
  pending: "Pending",
  inactive: "Inactive",
  rejected: "Rejected",
};

// ─── Helper Functions ──────────────────────────────────────────────────
const getInitials = (name) => {
  if (!name) return "U";
  return name.charAt(0).toUpperCase();
};

const formatDate = (dateString) => {
  if (!dateString) return "—";
  try {
    return new Date(dateString).toLocaleDateString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "—";
  }
};

// ─── Main Component ────────────────────────────────────────────────────
const UserProfileManagement = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [errored, setErrored] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUser, setSelectedUser] = useState(null);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [deletingUser, setDeletingUser] = useState(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    role: "student",
    status: "pending",
    phone: "",
    address: "",
    password: "",
  });
  const pageSize = 10;

  // ─── Toast ──────────────────────────────────────────────────────────
  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  // ─── Fetch Users ──────────────────────────────────────────────────
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    setErrored(false);
    setErrorMessage("");
    try {
      const response = await adminService.getUsers();
      const userData = response.data?.results || response.data || [];
      setUsers(userData);
    } catch (error) {
      console.error("Failed to fetch users:", error);
      setUsers([]);
      setErrored(true);
      setErrorMessage(error.message || "Failed to load users");
      showToast("Failed to load users", "error");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [showToast]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // ─── Refresh Handler ──────────────────────────────────────────────
  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    fetchUsers();
    showToast("Users refreshed", "success");
  }, [fetchUsers, showToast]);

  // ─── Stats ──────────────────────────────────────────────────────
  const stats = useMemo(() => {
    const total = users.length;
    const students = users.filter(u => u.role === "student").length;
    const teachers = users.filter(u => u.role === "teacher").length;
    const parents = users.filter(u => u.role === "parent").length;
    const staff = users.filter(u => u.role === "staff").length;
    const pending = users.filter(u => u.status === "pending").length;
    return { total, students, teachers, parents, staff, pending };
  }, [users]);

  // ─── Modal Handlers ──────────────────────────────────────────────
  const openAdd = useCallback(() => {
    setEditingUser(null);
    setFormData({
      name: "",
      email: "",
      role: "student",
      status: "pending",
      phone: "",
      address: "",
      password: "",
    });
    setModalOpen(true);
  }, []);
  
  const openEdit = useCallback((user) => {
    setEditingUser(user);
    setFormData({
      name: user.name || "",
      email: user.email || "",
      role: user.role || "student",
      status: user.status || "pending",
      phone: user.phone || "",
      address: user.address || "",
      password: "",
    });
    setModalOpen(true);
  }, []);
  
  const openDetail = useCallback((user) => {
    setSelectedUser(user);
    setDetailModalOpen(true);
  }, []);

  // ─── Submit Handler ──────────────────────────────────────────────
  const handleSubmit = useCallback(async (values) => {
    const userData = { ...formData, ...values };

    setSaving(true);
    try {
      if (editingUser) {
        const response = await adminService.updateUser(editingUser.id, userData);
        setUsers(prev => prev.map(u => u.id === editingUser.id ? { ...u, ...response.data } : u));
        showToast("User updated successfully", "success");
      } else {
        const response = await adminService.createUser(userData);
        setUsers(prev => [response.data, ...prev]);
        showToast("User created successfully", "success");
      }
      setModalOpen(false);
      setEditingUser(null);
    } catch (error) {
      console.error("Failed to save user:", error);
      showToast(error.message || "Failed to save user", "error");
      return error.response?.data;
    } finally {
      setSaving(false);
    }
  }, [formData, editingUser, showToast]);

  // ─── Delete Handler ──────────────────────────────────────────────
  const handleDelete = useCallback(async () => {
    if (!deletingUser) return;
    setSaving(true);
    try {
      await adminService.deleteUser(deletingUser.id);
      setUsers(prev => prev.filter(u => u.id !== deletingUser.id));
      showToast("User deleted successfully", "success");
      setDeletingUser(null);
    } catch (error) {
      console.error("Failed to delete user:", error);
      showToast("Failed to delete user", "error");
    } finally {
      setSaving(false);
    }
  }, [deletingUser, showToast]);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setEditingUser(null);
  }, []);

  // ─── Clear Search ──────────────────────────────────────────────
  const clearSearch = useCallback(() => {
    setSearchTerm("");
    setCurrentPage(1);
  }, []);

  // ─── Filter Logic ──────────────────────────────────────────────
  const filteredUsers = useMemo(() => {
    let filtered = users;
    
    if (activeTab !== "all") {
      if (activeTab === "pending") {
        filtered = users.filter(u => u.status === "pending");
      } else {
        filtered = users.filter(u => u.role === activeTab);
      }
    }
    
    if (debouncedSearchTerm) {
      const term = debouncedSearchTerm.toLowerCase();
      filtered = filtered.filter(u => 
        (u.name || "").toLowerCase().includes(term) ||
        (u.email || "").toLowerCase().includes(term) ||
        (u.role || "").toLowerCase().includes(term) ||
        (u.phone || "").toLowerCase().includes(term)
      );
    }
    
    return filtered;
  }, [users, activeTab, debouncedSearchTerm]);

  // ─── Pagination ────────────────────────────────────────────────
  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / pageSize));
  const startIndex = (currentPage - 1) * pageSize;
  const pageItems = filteredUsers.slice(startIndex, startIndex + pageSize);
  const hasActiveFilters = searchTerm || activeTab !== "all";

  const clearFilters = useCallback(() => {
    setSearchTerm("");
    setActiveTab("all");
    setCurrentPage(1);
  }, []);

  // ─── Loading State ──────────────────────────────────────────────
  if (loading) {
    return (
      <FadeIn>
        <div className="space-y-6 md:space-y-8 px-4 sm:px-6 md:px-8">
          <PageHeader 
            title="User Management" 
            subtitle="Manage all users across the system" 
            breadcrumbs={["Admin", "Users"]} 
          />
          <div className="flex flex-col items-center justify-center h-64 md:h-96">
            <div className="relative">
              <div className="animate-spin rounded-full h-12 w-12 md:h-16 md:w-16 border-4 border-blue-100 border-t-blue-600"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-6 w-6 md:h-8 md:w-8 rounded-full bg-blue-50 animate-pulse"></div>
              </div>
            </div>
            <p className="mt-4 md:mt-6 text-sm text-gray-500 font-medium">Loading users...</p>
          </div>
        </div>
      </FadeIn>
    );
  }

  // ─── Render ──────────────────────────────────────────────────────────
  return (
    <FadeIn>
      <div className="space-y-6 md:space-y-8 px-4 sm:px-6 md:px-8">
        <PageHeader 
          title="User Management" 
          subtitle={`Manage all users across the system${users.length > 0 ? ` — ${users.length} total users` : ""}`}
          breadcrumbs={["Admin", "Users"]}
          icon={Users}
          action={
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <button 
                onClick={handleRefresh} 
                disabled={refreshing} 
                className="hidden sm:inline-flex items-center gap-1 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 text-xs md:text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 md:w-4 md:h-4 ${refreshing ? "animate-spin" : ""}`} />
                Refresh
              </button>
              <button 
                onClick={openAdd}
                className="inline-flex items-center gap-1 md:gap-2 px-3 md:px-5 py-1.5 md:py-2 text-xs md:text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/25 transition-all duration-200"
              >
                <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span className="hidden xs:inline">Add User</span>
                <span className="xs:hidden">Add</span>
              </button>
            </div>
          }
        />

        {errored && (
          <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-3 md:px-4 py-3 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <p className="font-medium">Error loading users</p>
              <p className="text-amber-600 break-words">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <Card className="p-3 md:p-4 border-l-4 border-l-blue-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Total Users</p>
            <p className="text-xl md:text-2xl font-bold text-gray-800">{stats.total}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">All users</p>
          </Card>
          <Card className="p-3 md:p-4 border-l-4 border-l-emerald-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Students</p>
            <p className="text-xl md:text-2xl font-bold text-emerald-600">{stats.students}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Enrolled</p>
          </Card>
          <Card className="p-3 md:p-4 border-l-4 border-l-blue-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Teachers</p>
            <p className="text-xl md:text-2xl font-bold text-blue-600">{stats.teachers}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Active staff</p>
          </Card>
          <Card className="p-3 md:p-4 border-l-4 border-l-amber-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Pending</p>
            <p className="text-xl md:text-2xl font-bold text-amber-600">{stats.pending}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Awaiting approval</p>
          </Card>
        </div>

        <Card className="p-0 overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
          {/* Tabs */}
          <div className="border-b border-gray-100 overflow-x-auto bg-gray-50/60">
            <div className="flex gap-0.5 p-1.5 min-w-max">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.value;
                const count = tab.value === "all" 
                  ? users.length 
                  : tab.value === "pending"
                    ? users.filter(u => u.status === "pending").length
                    : users.filter(u => u.role === tab.value).length;
                
                return (
                  <button 
                    key={tab.label} 
                    onClick={() => {
                      setActiveTab(tab.value);
                      setCurrentPage(1);
                    }} 
                    className={`
                      inline-flex items-center gap-1 sm:gap-2 px-2.5 sm:px-4 py-1.5 sm:py-2.5 rounded-xl text-[10px] sm:text-sm font-medium transition-all whitespace-nowrap
                      ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25' : 'text-gray-600 hover:bg-gray-100/80 hover:text-gray-900'}
                    `}
                  >
                    <Icon className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                    <span className="hidden xs:inline">{tab.label}</span>
                    <span className="xs:hidden">{tab.value === "all" ? "All" : tab.value.charAt(0).toUpperCase()}</span>
                    <span className={`text-[8px] sm:text-xs px-1 sm:px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-gray-200 text-gray-600'}`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search Bar */}
          <div className="p-3 sm:p-4 md:p-6 border-b border-gray-100 bg-gray-50/60">
            <div className="flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search users by name, email, or role..."
                    value={searchTerm}
                    onChange={(e) => {
                      setSearchTerm(e.target.value);
                      setCurrentPage(1);
                    }}
                    className="w-full pl-9 md:pl-10 pr-9 md:pr-10 py-2 md:py-2.5 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all text-xs md:text-sm"
                  />
                  {searchTerm && (
                    <button onClick={clearSearch} className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors">
                      <X className="h-3.5 w-3.5 md:h-4 md:w-4" />
                    </button>
                  )}
                </div>
                {hasActiveFilters && (
                  <button onClick={clearFilters} className="px-3 md:px-4 py-2 md:py-2.5 text-xs md:text-sm font-medium text-gray-500 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all flex items-center gap-1 whitespace-nowrap">
                    <X className="w-3 h-3 md:w-3.5 md:h-3.5" /> Clear
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Table / Mobile Cards */}
          <div className="overflow-x-auto">
            {pageItems.length === 0 ? (
              <EmptyState icon={Users} title={hasActiveFilters ? "No users match your filters" : "No users found"} description={hasActiveFilters ? "Try adjusting your search or filters" : "Add a user to get started"} actionLabel="Add User" onAction={openAdd} />
            ) : (
              <>
                {/* Mobile Card View */}
                <div className="block md:hidden">
                  <div className="divide-y divide-gray-100">
                    {pageItems.map((user) => {
                      const RoleIcon = ROLE_ICON[user.role] || Users;
                      const statusIcon = STATUS_ICON[user.status] || null;
                      return (
                        <div 
                          key={user.id} 
                          className="p-4 hover:bg-blue-50/30 transition-colors cursor-pointer"
                          onClick={() => openDetail(user)}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                                  {getInitials(user.name)}
                                </div>
                                <div className="min-w-0 flex-1">
                                  <p className="font-medium text-gray-800 text-sm truncate">{user.name || "—"}</p>
                                  <p className="text-xs text-gray-500 truncate">{user.email || "—"}</p>
                                </div>
                              </div>
                              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                                <Badge className={`${ROLE_BADGE[user.role] || "bg-gray-100 text-gray-700 border-gray-200"} text-[10px] flex items-center gap-1`}>
                                  <RoleIcon className="w-3 h-3" />
                                  {ROLE_LABELS[user.role] || user.role || "User"}
                                </Badge>
                                <Badge className={`${STATUS_BADGE[user.status] || "bg-gray-100 text-gray-700 border-gray-200"} text-[10px] flex items-center gap-1`}>
                                  {statusIcon}
                                  {STATUS_LABELS[user.status] || user.status || "Unknown"}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-1.5 mt-1 text-[10px] text-gray-400">
                                <Calendar className="w-3 h-3" />
                                {formatDate(user.joined || user.created_at)}
                              </div>
                            </div>
                            <div className="flex items-center gap-1 ml-2">
                              <button 
                                onClick={(e) => { e.stopPropagation(); openEdit(user); }}
                                className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all"
                                aria-label={`Edit ${user.name}`}
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                              <button 
                                onClick={(e) => { e.stopPropagation(); setDeletingUser(user); }}
                                className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-all"
                                aria-label={`Delete ${user.name}`}
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50 border-b border-gray-200">
                        <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">User</th>
                        <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Email</th>
                        <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Role</th>
                        <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Status</th>
                        <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Joined</th>
                        <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                      {pageItems.map((user) => {
                        const RoleIcon = ROLE_ICON[user.role] || Users;
                        const statusIcon = STATUS_ICON[user.status] || null;
                        return (
                          <tr 
                            key={user.id} 
                            className="hover:bg-blue-50/30 transition-colors group cursor-pointer"
                            onClick={() => openDetail(user)}
                          >
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 shrink-0 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold shadow-sm">
                                  {getInitials(user.name)}
                                </div>
                                <div className="min-w-0">
                                  <p className="font-medium text-gray-800 text-sm truncate max-w-[120px]">{user.name || "—"}</p>
                                  {user.phone && (
                                    <div className="flex items-center gap-1.5 mt-0.5">
                                      <Phone className="w-3 h-3 text-gray-400 shrink-0" />
                                      <p className="text-xs text-gray-500 truncate max-w-[100px]">{user.phone}</p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-1.5">
                                <Mail className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                <span className="text-sm text-gray-600 truncate max-w-[150px]">{user.email || "—"}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <Badge className={`${ROLE_BADGE[user.role] || "bg-gray-100 text-gray-700 border-gray-200"} text-xs flex items-center gap-1.5 whitespace-nowrap`}>
                                <RoleIcon className="w-3 h-3 shrink-0" />
                                {ROLE_LABELS[user.role] || user.role || "User"}
                              </Badge>
                            </td>
                            <td className="px-4 py-3.5">
                              <Badge className={`${STATUS_BADGE[user.status] || "bg-gray-100 text-gray-700 border-gray-200"} text-xs flex items-center gap-1.5 whitespace-nowrap`}>
                                {statusIcon}
                                {STATUS_LABELS[user.status] || user.status || "Unknown"}
                              </Badge>
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="flex items-center gap-1.5 text-sm text-gray-600 whitespace-nowrap">
                                <Calendar className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                                {formatDate(user.joined || user.created_at)}
                              </div>
                            </td>
                            <td className="px-4 py-3.5 text-right">
                              <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                <button 
                                  onClick={(e) => { e.stopPropagation(); openEdit(user); }}
                                  className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all"
                                  aria-label={`Edit ${user.name}`}
                                >
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); setDeletingUser(user); }}
                                  className="p-2 rounded-lg hover:bg-red-50 text-gray-500 hover:text-red-600 transition-all"
                                  aria-label={`Delete ${user.name}`}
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
              </>
            )}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            startIndex={startIndex}
            itemsShown={pageItems.length}
            totalItems={filteredUsers.length}
            onPageChange={setCurrentPage}
          />
        </Card>
      </div>

      {/* User Form Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
              <h3 className="font-semibold text-gray-800 text-base sm:text-lg">
                {editingUser ? "Edit User" : "Add New User"}
              </h3>
              <button onClick={closeModal} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
            <SchemaForm
              schema={editingUser ? userEditSchema : userCreateSchema}
              fields={[
                { name: "name", label: "Full Name", placeholder: "Enter full name", required: true },
                { name: "email", label: "Email", type: "email", placeholder: "Enter email address", required: true },
                { name: "role", label: "Role", type: "select", required: true, options: [{ value: "student", label: "Student" }, { value: "teacher", label: "Teacher" }, { value: "parent", label: "Parent" }, { value: "staff", label: "Staff" }, { value: "admin", label: "Admin" }] },
                { name: "status", label: "Status", type: "select", required: true, options: [{ value: "pending", label: "Pending" }, { value: "active", label: "Active" }, { value: "inactive", label: "Inactive" }, { value: "rejected", label: "Rejected" }] },
                { name: "phone", label: "Phone", placeholder: "Enter phone number" },
                { name: "address", label: "Address", placeholder: "Enter address" },
                ...(editingUser ? [] : [{ name: "password", label: "Password", type: "password", placeholder: "Enter password", required: true }]),
              ]}
              defaultValues={formData}
              onSubmit={handleSubmit}
              onCancel={closeModal}
              saving={saving}
              submitLabel={editingUser ? "Update User" : "Create User"}
            />
          </div>
        </div>
      )}

      {deletingUser && (
        <ConfirmDialog
          open={true}
          title="Delete this user?"
          message={`This permanently removes ${deletingUser.name}'s profile and login. This can't be undone.`}
          confirmLabel="Delete User"
          onConfirm={handleDelete}
          onCancel={() => setDeletingUser(null)}
          loading={saving}
        />
      )}

      {detailModalOpen && selectedUser && (
        <UserDetailModal
          open={detailModalOpen}
          user={selectedUser}
          role={selectedUser.role}
          onClose={() => {
            setDetailModalOpen(false);
            setSelectedUser(null);
          }}
          onEdit={() => {
            setDetailModalOpen(false);
            setTimeout(() => {
              openEdit(selectedUser);
            }, 300);
          }}
        />
      )}

      {/* Toast */}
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

export default UserProfileManagement;