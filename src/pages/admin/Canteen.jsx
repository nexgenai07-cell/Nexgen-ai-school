// src/modules/admin/pages/Canteen.jsx
import { EmptyState } from "@/components/shared/ListState";
import { useDebounce } from "@/hooks/useDebounce";
import { useState, useEffect, useCallback, useMemo } from "react";
import { Search, Plus, Edit, Trash2, Utensils, ShoppingCart, X, RefreshCw, AlertCircle, Eye, CheckCircle, Tag } from "lucide-react";
import PageHeader from "@/components/layouts/PageHeader";
import { Badge } from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import { FadeIn } from "@/components/admin/animations/index.jsx";
import Pagination from "@/components/admin/common/TablePagination";
import ConfirmDialog from "@/components/admin/common/ConfirmModal";
import api from "@/lib/axiosInstance";
import * as canteenEndpoints from "@/api/canteen.api";
import { CATEGORIES_API, MENU_ITEMS_API, ORDER_ITEMS_API, ORDER_STATUS, ORDER_STATUS_ICONS, CATEGORY_COLORS } from "@/components/admin/canteen/constants";
import { formatCurrency, getStatusColor, getStatusLabel } from "@/components/admin/canteen/utils";
import CategoryModal from "@/components/admin/canteen/CategoryModal";
import MenuItemModal from "@/components/admin/canteen/MenuItemModal";
import OrderModal from "@/components/admin/canteen/OrderModal";
import ViewDetailsModal from "@/components/admin/canteen/ViewDetailsModal";
import UpdateOrderStatusModal from "@/components/admin/canteen/UpdateOrderStatusModal";


// --- Main Component ----------------------------------------------------
const Canteen = () => {
  // --- State --------------------------------------------------------------
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("menu");
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [deletingItem, setDeletingItem] = useState(null);
  const [categoryModalOpen, setCategoryModalOpen] = useState(false);
  const [menuModalOpen, setMenuModalOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("add");
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState(null);
  const [categoryFormData, setCategoryFormData] = useState({ name: "", description: "", color: "default" });
  const [menuFormData, setMenuFormData] = useState({ name: "", category: "", price: "", stock: "", is_available: true, description: "" });
  const [orderFormData, setOrderFormData] = useState({ menu_item: "", quantity: 1, student: "", status: "placed" });
  const itemsPerPage = 10;

  const showToast = useCallback((message, type = "info") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  }, []);

  // --- Fetch Data ----------------------------------------------------------
  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [menuRes, categoriesRes, ordersRes] = await Promise.all([
        canteenEndpoints.fetchMenuItems(),
        canteenEndpoints.fetchCategories(),
        canteenEndpoints.fetchOrderItems(),
      ]);
      setMenuItems(menuRes.data?.results || menuRes.data || []);
      setCategories(categoriesRes.data?.results || categoriesRes.data || []);
      setOrders(ordersRes.data?.results || ordersRes.data || []);
    } catch (error) {
      console.error("Failed to fetch canteen data:", error);
      if (error.response?.status === 401) {
        setError("Authentication failed. Please login again.");
      } else if (error.response?.status === 404) {
        setError("Canteen endpoint not found.");
      } else if (error.response?.status === 403) {
        setError("You don't have permission to access canteen data.");
      } else {
        setError(error.response?.data?.detail || "Failed to load canteen data");
      }
      setMenuItems([]);
      setCategories([]);
      setOrders([]);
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
    showToast("Canteen data refreshed", "success");
  }, [fetchData, showToast]);

  // --- Helper Functions ---------------------------------------------------
  const getCategoryName = useCallback((category) => {
    if (!category) return "—";
    if (typeof category === 'string') return category;
    if (typeof category === 'object' && category.name) return category.name;
    if (typeof category === 'object' && category.title) return category.title;
    return "—";
  }, []);

  const getMenuItemName = useCallback((menuItemId) => {
    if (!menuItemId) return "—";
    const item = menuItems.find(i => i.id === menuItemId);
    return item?.name || "—";
  }, [menuItems]);

  const getOrderStatus = useCallback((status) => {
    return ORDER_STATUS[status] || { label: status || "Unknown", color: "bg-gray-50 text-gray-700 border-gray-200" };
  }, []);

  // --- Filter Logic ------------------------------------------------------
  const filteredMenuItems = useMemo(() => {
    if (!debouncedSearchTerm) return menuItems;
    const search = debouncedSearchTerm.toLowerCase();
    return menuItems.filter(item => {
      return (item.name?.toLowerCase() || "").includes(search) ||
             getCategoryName(item.category).toLowerCase().includes(search) ||
             (item.price?.toString() || "").includes(search);
    });
  }, [menuItems, debouncedSearchTerm, getCategoryName]);

  const filteredOrders = useMemo(() => {
    if (!debouncedSearchTerm) return orders;
    const search = debouncedSearchTerm.toLowerCase();
    return orders.filter(order => {
      return getMenuItemName(order.menu_item).toLowerCase().includes(search) ||
             (order.status?.toLowerCase() || "").includes(search) ||
             (order.student?.name || "").toLowerCase().includes(search);
    });
  }, [orders, debouncedSearchTerm, getMenuItemName]);

  const filteredCategories = useMemo(() => {
    if (!debouncedSearchTerm) return categories;
    const search = debouncedSearchTerm.toLowerCase();
    return categories.filter(category => {
      return (category.name?.toLowerCase() || "").includes(search) ||
             (category.description?.toLowerCase() || "").includes(search);
    });
  }, [categories, debouncedSearchTerm]);

  const currentItems = activeTab === "menu" ? filteredMenuItems : 
                       activeTab === "orders" ? filteredOrders : 
                       filteredCategories;
  const totalPages = Math.max(1, Math.ceil(currentItems.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const pageItems = currentItems.slice(startIndex, startIndex + itemsPerPage);

  // --- Stats -------------------------------------------------------------
  const stats = useMemo(() => {
    const totalItems = menuItems.length;
    const availableItems = menuItems.filter(i => i.is_available !== false).length;
    const lowStockItems = menuItems.filter(i => i.is_available !== false && i.stock && i.stock <= 5).length;
    const totalOrders = orders.length;
    const pendingOrders = orders.filter(o => o.status === "placed" || o.status === "preparing").length;
    const totalRevenue = orders.reduce((sum, o) => sum + (Number(o.total_amount) || 0), 0);
    return { totalItems, availableItems, lowStockItems, totalOrders, pendingOrders, totalRevenue, totalCategories: categories.length };
  }, [menuItems, orders, categories]);

  // --- CRUD Operations ----------------------------------------------------
  const handleSaveCategory = async () => {
    if (!categoryFormData.name) { 
      showToast("Please enter a category name", "error"); 
      return; 
    }
    setSaving(true);
    try {
      const payload = { 
        name: categoryFormData.name.trim(), 
        description: categoryFormData.description?.trim() || "", 
        color: categoryFormData.color || "default" 
      };
      if (modalMode === "edit" && selectedCategory) {
        const response = await canteenEndpoints.updateCategoriesById(selectedCategory.id, payload);
        setCategories(prev => prev.map(c => c.id === selectedCategory.id ? { ...c, ...response.data } : c));
        showToast("Category updated", "success");
      } else {
        const response = await canteenEndpoints.createCategories(payload);
        setCategories(prev => [response.data, ...prev]);
        showToast("Category added", "success");
      }
      setCategoryModalOpen(false);
      setCategoryFormData({ name: "", description: "", color: "default" });
      setSelectedCategory(null);
    } catch (error) { 
      showToast(error.response?.data?.detail || "Failed to save category", "error"); 
    } finally { 
      setSaving(false); 
    }
  };

  const handleSaveMenuItem = async () => {
    if (!menuFormData.name || !menuFormData.category || !menuFormData.price) {
      showToast("Please fill in all required fields", "error");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        name: menuFormData.name.trim(),
        category: Number(menuFormData.category),
        price: Number(menuFormData.price),
        stock: Number(menuFormData.stock) || 0,
        is_available: menuFormData.is_available !== false,
        description: menuFormData.description?.trim() || "",
      };
      if (modalMode === "edit" && selectedItem) {
        const response = await canteenEndpoints.updateMenuItemsById(selectedItem.id, payload);
        setMenuItems(prev => prev.map(i => i.id === selectedItem.id ? { ...i, ...response.data } : i));
        showToast("Item updated", "success");
      } else {
        const response = await canteenEndpoints.createMenuItems(payload);
        setMenuItems(prev => [response.data, ...prev]);
        showToast("Item added", "success");
      }
      setMenuModalOpen(false);
      setMenuFormData({ name: "", category: "", price: "", stock: "", is_available: true, description: "" });
      setSelectedItem(null);
    } catch (error) { 
      showToast(error.response?.data?.detail || "Failed to save item", "error"); 
    } finally { 
      setSaving(false); 
    }
  };

  const handleAddOrder = async () => {
    if (!orderFormData.menu_item || !orderFormData.quantity) {
      showToast("Please select a menu item and quantity", "error");
      return;
    }
    setSaving(true);
    try {
      const payload = {
        menu_item: Number(orderFormData.menu_item),
        quantity: Number(orderFormData.quantity),
        student: orderFormData.student?.trim() || "",
        status: orderFormData.status || "placed",
      };
      const response = await canteenEndpoints.createOrderItems(payload);
      setOrders(prev => [response.data, ...prev]);
      showToast("Order created", "success");
      setOrderModalOpen(false);
      setOrderFormData({ menu_item: "", quantity: 1, student: "", status: "placed" });
    } catch (error) { 
      showToast(error.response?.data?.detail || "Failed to create order", "error"); 
    } finally { 
      setSaving(false); 
    }
  };

  const handleUpdateOrderStatus = async (orderId, status) => {
    setSaving(true);
    try {
      const response = await canteenEndpoints.updateOrderItemsById(orderId, { status });
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, ...response.data } : o));
      showToast(`Order status updated to ${ORDER_STATUS[status]?.label || status}`, "success");
      setStatusModalOpen(false);
      setSelectedOrder(null);
    } catch (error) { 
      showToast(error.response?.data?.detail || "Failed to update status", "error"); 
    } finally { 
      setSaving(false); 
    }
  };

  const handleDelete = async () => {
    if (!deletingItem) return;
    setSaving(true);
    try {
      const apiUrl = activeTab === "menu" ? MENU_ITEMS_API : 
                     activeTab === "orders" ? ORDER_ITEMS_API : 
                     CATEGORIES_API;
      await api.delete(`${apiUrl}${deletingItem.id}/`);
      if (activeTab === "menu") {
        setMenuItems(prev => prev.filter(item => item.id !== deletingItem.id));
      } else if (activeTab === "orders") {
        setOrders(prev => prev.filter(order => order.id !== deletingItem.id));
      } else {
        setCategories(prev => prev.filter(cat => cat.id !== deletingItem.id));
      }
      showToast(`${activeTab === "menu" ? "Menu item" : activeTab === "orders" ? "Order" : "Category"} deleted`, "success");
      setDeletingItem(null);
    } catch (error) { 
      showToast(error.response?.data?.detail || "Failed to delete", "error"); 
    } finally { 
      setSaving(false); 
    }
  };


  // --- Tabs -------------------------------------------------------------
  const tabs = [
    { id: "menu", label: "Menu Items", icon: <Utensils className="w-3 h-3 sm:w-4 sm:h-4" />, count: menuItems.length },
    { id: "orders", label: "Orders", icon: <ShoppingCart className="w-3 h-3 sm:w-4 sm:h-4" />, count: orders.length },
    { id: "categories", label: "Categories", icon: <Tag className="w-3 h-3 sm:w-4 sm:h-4" />, count: categories.length },
  ];

  // --- Loading State ----------------------------------------------------
  if (loading) {
    return (
      <FadeIn>
        <div className="space-y-6 md:space-y-8">
          <PageHeader 
            title="Canteen Management" 
            subtitle="Manage canteen menu, orders, and categories" 
            breadcrumbs={["Admin", "Canteen"]} 
          />
          <div className="flex flex-col items-center justify-center h-64 md:h-96">
            <div className="animate-spin rounded-full h-12 w-12 md:h-16 md:w-16 border-4 border-blue-100 border-t-blue-600" />
            <p className="mt-4 md:mt-6 text-sm text-gray-500 font-medium">Loading canteen data...</p>
          </div>
        </div>
      </FadeIn>
    );
  }

  // --- Render ----------------------------------------------------------
  return (
    <FadeIn>
      <div className="space-y-6 md:space-y-8 px-4 sm:px-6 md:px-8">
        <PageHeader 
          title="Canteen Management" 
          subtitle={`Manage canteen menu, orders, and categories${menuItems.length > 0 ? ` — ${menuItems.length} items, ${orders.length} orders` : ""}`}
          breadcrumbs={["Admin", "Canteen"]}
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
                onClick={() => {
                  if (activeTab === "menu") { 
                    setModalMode("add"); 
                    setMenuFormData({ name: "", category: "", price: "", stock: "", is_available: true, description: "" }); 
                    setMenuModalOpen(true); 
                  } else if (activeTab === "orders") { 
                    setOrderFormData({ menu_item: "", quantity: 1, student: "", status: "placed" }); 
                    setOrderModalOpen(true); 
                  } else { 
                    setModalMode("add"); 
                    setCategoryFormData({ name: "", description: "", color: "default" }); 
                    setCategoryModalOpen(true); 
                  }
                }}
                className="inline-flex items-center gap-1 md:gap-2 px-3 md:px-5 py-1.5 md:py-2 text-xs md:text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/25 transition-all duration-200"
              >
                <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                <span className="hidden xs:inline">{activeTab === "menu" ? "Add Item" : activeTab === "orders" ? "Add Order" : "Add Category"}</span>
                <span className="xs:hidden">Add</span>
              </button>
            </div>
          }
        />

        {error && (
          <div className="text-sm text-amber-700 bg-amber-50 border border-amber-100 rounded-xl px-3 md:px-4 py-3 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 md:w-5 md:h-5 text-amber-500 shrink-0 mt-0.5" />
            <div className="min-w-0 flex-1">
              <p className="font-medium">Error loading canteen</p>
              <p className="text-amber-600 break-words">{error}</p>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
          <Card className="p-3 md:p-4 border-l-4 border-l-blue-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Menu Items</p>
            <p className="text-xl md:text-2xl font-bold text-gray-800">{stats.totalItems}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">{stats.availableItems} available</p>
          </Card>
          <Card className="p-3 md:p-4 border-l-4 border-l-emerald-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Total Orders</p>
            <p className="text-xl md:text-2xl font-bold text-emerald-600">{stats.totalOrders}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">{stats.pendingOrders} pending</p>
          </Card>
          <Card className="p-3 md:p-4 border-l-4 border-l-amber-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Low Stock</p>
            <p className="text-xl md:text-2xl font-bold text-amber-600">{stats.lowStockItems}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Need restocking</p>
          </Card>
          <Card className="p-3 md:p-4 border-l-4 border-l-purple-500">
            <p className="text-[10px] md:text-xs font-medium text-gray-500 uppercase tracking-wider">Revenue</p>
            <p className="text-xl md:text-2xl font-bold text-purple-600">{formatCurrency(stats.totalRevenue)}</p>
            <p className="text-[10px] md:text-xs text-gray-400 mt-0.5 md:mt-1">Total sales</p>
          </Card>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200 overflow-x-auto">
          <nav className="-mb-px flex gap-3 sm:gap-6 min-w-max">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button 
                  key={tab.id}
                  onClick={() => { setActiveTab(tab.id); setCurrentPage(1); setSearchTerm(""); }}
                  className={`pb-2 sm:pb-3 px-1 text-xs sm:text-sm font-medium border-b-2 transition-colors flex items-center gap-1 sm:gap-2 whitespace-nowrap ${
                    isActive ? "border-blue-600 text-blue-600" : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                  }`}
                >
                  {tab.icon} 
                  <span className="hidden xs:inline">{tab.label}</span>
                  <span className="xs:hidden">{tab.id.charAt(0).toUpperCase()}</span>
                  <Badge className={isActive ? "bg-blue-100 text-blue-600 text-[8px] sm:text-xs" : "bg-gray-100 text-gray-600 text-[8px] sm:text-xs"}>{tab.count}</Badge>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Main Card */}
        <Card className="p-0 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
          <div className="p-3 sm:p-6 border-b border-gray-100 bg-gray-50/60">
            <div className="flex flex-col gap-3">
              <div className="flex-1 relative group">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder={
                    activeTab === "menu" ? "Search by name, category, or price..." :
                    activeTab === "orders" ? "Search by item, student, or status..." :
                    "Search by name or description..."
                  }
                  value={searchTerm}
                  onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                  className="w-full pl-9 md:pl-10 pr-9 md:pr-10 py-2 md:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all bg-white/50 backdrop-blur-sm text-xs md:text-sm"
                  disabled={currentItems.length === 0}
                />
                {searchTerm && (
                  <button 
                    onClick={() => setSearchTerm("")} 
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <X className="h-3.5 w-3.5 md:h-4 md:w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {currentItems.length === 0 ? (
              <div className="text-center py-12 md:py-16">
                <div className="flex flex-col items-center gap-3 md:gap-4">
                  <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-gray-100 flex items-center justify-center">
                    {activeTab === "menu" ? <Utensils className="w-8 h-8 md:w-10 md:h-10 text-gray-400" /> :
                     activeTab === "orders" ? <ShoppingCart className="w-8 h-8 md:w-10 md:h-10 text-gray-400" /> :
                     <Tag className="w-8 h-8 md:w-10 md:h-10 text-gray-400" />}
                  </div>
                  <EmptyState title={`No ${activeTab === "menu" ? "Menu Items" : activeTab === "orders" ? "Orders" : "Categories"} Found`} description={searchTerm ? "Try adjusting your search terms" :
                       activeTab === "menu" ? "Add a menu item to get started" :
                       activeTab === "orders" ? "Orders will appear here once placed" :
                       "Add a category to organize your menu items"} />
                  {!searchTerm && !error?.includes("not configured") && (
                    <button onClick={() => {
                        if (activeTab === "menu") { 
                          setModalMode("add"); 
                          setMenuFormData({ name: "", category: "", price: "", stock: "", is_available: true, description: "" }); 
                          setMenuModalOpen(true); 
                        } else if (activeTab === "orders") { 
                          setOrderFormData({ menu_item: "", quantity: 1, student: "", status: "placed" }); 
                          setOrderModalOpen(true); 
                        } else { 
                          setModalMode("add"); 
                          setCategoryFormData({ name: "", description: "", color: "default" }); 
                          setCategoryModalOpen(true); 
                        }
                      }}
                      className="mt-3 md:mt-4 inline-flex items-center gap-2 px-4 md:px-5 py-2 md:py-2.5 text-xs md:text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/25 transition-all duration-200"
                    >
                      <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                      {activeTab === "menu" ? "Add Item" : activeTab === "orders" ? "Add Order" : "Add Category"}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <>
                {/* Mobile Card View */}
                <div className="block md:hidden">
                  <div className="divide-y divide-gray-100">
                    {pageItems.map((item) => {
                      if (activeTab === "menu") {
                        const stock = Number(item.stock) || 0;
                        const status = item.is_available !== false;
                        return (
                          <div key={item.id} className="p-4 hover:bg-blue-50/30 transition-colors">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                                    <Utensils className="w-4 h-4 text-orange-600" />
                                  </div>
                                  <span className="font-medium text-gray-900 text-sm truncate">{item.name || "—"}</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                                  <Badge className="bg-purple-50 text-purple-700 border-purple-200 text-[10px]">
                                    {getCategoryName(item.category)}
                                  </Badge>
                                  <span className="text-sm font-medium text-gray-900">{formatCurrency(item.price)}</span>
                                  <Badge className={stock === 0 ? "bg-red-50 text-red-700 border-red-200 text-[10px]" : stock <= 5 ? "bg-amber-50 text-amber-700 border-amber-200 text-[10px]" : "bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px]"}>
                                    Stock: {stock}
                                  </Badge>
                                </div>
                                <div className="mt-1.5">
                                  <Badge className={getStatusColor(status, stock)}>{getStatusLabel(status, stock)}</Badge>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 ml-2">
                                <button onClick={() => { setSelectedItem(item); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button onClick={() => { setModalMode("edit"); setSelectedItem(item); setMenuFormData({ name: item.name || "", category: item.category || "", price: item.price || "", stock: item.stock || "", is_available: item.is_available !== false, description: item.description || "" }); setMenuModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all">
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button onClick={() => setDeletingItem(item)} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      } else if (activeTab === "orders") {
                        const status = getOrderStatus(item.status);
                        return (
                          <div key={item.id} className="p-4 hover:bg-blue-50/30 transition-colors">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                                    <ShoppingCart className="w-4 h-4 text-orange-600" />
                                  </div>
                                  <span className="font-medium text-gray-900 text-sm truncate">{getMenuItemName(item.menu_item)}</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                                  <span className="text-xs text-gray-600">{item.student?.name || "—"}</span>
                                  <span className="text-xs text-gray-500">×{item.quantity || 1}</span>
                                  <span className="text-sm font-medium text-gray-900">{formatCurrency(item.total_amount || item.price || 0)}</span>
                                </div>
                                <div className="mt-1.5">
                                  <Badge className={`${status.color} flex items-center gap-1 text-[10px]`}>
                                    {ORDER_STATUS_ICONS[item.status]}
                                    {status.label}
                                  </Badge>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 ml-2">
                                <button onClick={() => { setSelectedOrder(item); setStatusModalOpen(true); }} className="p-2 rounded-lg hover:bg-emerald-50 text-emerald-600 transition-all">
                                  <CheckCircle className="w-4 h-4" />
                                </button>
                                <button onClick={() => { setSelectedOrder(item); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button onClick={() => setDeletingItem(item)} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      } else {
                        const colorClass = CATEGORY_COLORS[item.color] || CATEGORY_COLORS.default;
                        const itemCount = menuItems.filter(i => i.category === item.id || i.category === item.id.toString()).length;
                        return (
                          <div key={item.id} className="p-4 hover:bg-blue-50/30 transition-colors">
                            <div className="flex items-start justify-between">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <div className={`w-8 h-8 rounded-lg ${colorClass} flex items-center justify-center shrink-0`}>
                                    <Tag className="w-4 h-4" />
                                  </div>
                                  <span className="font-medium text-gray-900 text-sm truncate">{item.name || "—"}</span>
                                </div>
                                <p className="text-xs text-gray-600 truncate">{item.description || "—"}</p>
                                <div className="mt-1">
                                  <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-[10px]">{itemCount} items</Badge>
                                </div>
                              </div>
                              <div className="flex items-center gap-1 ml-2">
                                <button onClick={() => { setSelectedCategory(item); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all">
                                  <Eye className="w-4 h-4" />
                                </button>
                                <button onClick={() => { setModalMode("edit"); setSelectedCategory(item); setCategoryFormData({ name: item.name || "", description: item.description || "", color: item.color || "default" }); setCategoryModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all">
                                  <Edit className="w-4 h-4" />
                                </button>
                                <button onClick={() => setDeletingItem(item)} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all">
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      }
                    })}
                  </div>
                </div>

                {/* Desktop Table View */}
                <div className="hidden md:block overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-gray-50/80 border-b border-gray-100">
                        {activeTab === "menu" && (
                          <>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Item</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Price</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                          </>
                        )}
                        {activeTab === "orders" && (
                          <>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Item</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Student</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Qty</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Total</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                          </>
                        )}
                        {activeTab === "categories" && (
                          <>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Category</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</th>
                            <th className="text-left px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Items</th>
                            <th className="text-right px-4 py-3.5 text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {pageItems.map((item) => {
                        if (activeTab === "menu") {
                          const stock = Number(item.stock) || 0;
                          const status = item.is_available !== false;
                          return (
                            <tr key={item.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                              <td className="px-4 py-3.5">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                                    <Utensils className="w-4 h-4 text-orange-600" />
                                  </div>
                                  <span className="font-medium text-gray-900 truncate max-w-[150px]">{item.name || "—"}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3.5">
                                <Badge className="bg-purple-50 text-purple-700 border-purple-200 text-xs whitespace-nowrap">
                                  {getCategoryName(item.category)}
                                </Badge>
                              </td>
                              <td className="px-4 py-3.5 font-medium text-gray-900">{formatCurrency(item.price)}</td>
                              <td className="px-4 py-3.5">
                                <Badge className={stock === 0 ? "bg-red-50 text-red-700 border-red-200 text-xs" : stock <= 5 ? "bg-amber-50 text-amber-700 border-amber-200 text-xs" : "bg-emerald-50 text-emerald-700 border-emerald-200 text-xs"}>
                                  {stock}
                                </Badge>
                              </td>
                              <td className="px-4 py-3.5">
                                <Badge className={getStatusColor(status, stock)}>{getStatusLabel(status, stock)}</Badge>
                              </td>
                              <td className="px-4 py-3.5 text-right">
                                <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => { setSelectedItem(item); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View">
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  <button onClick={() => { setModalMode("edit"); setSelectedItem(item); setMenuFormData({ name: item.name || "", category: item.category || "", price: item.price || "", stock: item.stock || "", is_available: item.is_available !== false, description: item.description || "" }); setMenuModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit">
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button onClick={() => setDeletingItem(item)} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete">
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        } else if (activeTab === "orders") {
                          const status = getOrderStatus(item.status);
                          return (
                            <tr key={item.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                              <td className="px-4 py-3.5">
                                <div className="flex items-center gap-3">
                                  <div className="w-8 h-8 rounded-lg bg-orange-50 flex items-center justify-center shrink-0">
                                    <ShoppingCart className="w-4 h-4 text-orange-600" />
                                  </div>
                                  <span className="font-medium text-gray-900 truncate max-w-[150px]">{getMenuItemName(item.menu_item)}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3.5 text-gray-700 truncate max-w-[120px]">{item.student?.name || "—"}</td>
                              <td className="px-4 py-3.5 text-gray-700">{item.quantity || 1}</td>
                              <td className="px-4 py-3.5 font-medium text-gray-900">{formatCurrency(item.total_amount || item.price || 0)}</td>
                              <td className="px-4 py-3.5">
                                <Badge className={`${status.color} flex items-center gap-1 text-xs whitespace-nowrap`}>
                                  {ORDER_STATUS_ICONS[item.status]}
                                  {status.label}
                                </Badge>
                              </td>
                              <td className="px-4 py-3.5 text-right">
                                <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => { setSelectedOrder(item); setStatusModalOpen(true); }} className="p-2 rounded-lg hover:bg-emerald-50 text-emerald-600 transition-all" title="Update status">
                                    <CheckCircle className="w-4 h-4" />
                                  </button>
                                  <button onClick={() => { setSelectedOrder(item); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View">
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  <button onClick={() => setDeletingItem(item)} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete">
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        } else {
                          const colorClass = CATEGORY_COLORS[item.color] || CATEGORY_COLORS.default;
                          const itemCount = menuItems.filter(i => i.category === item.id || i.category === item.id.toString()).length;
                          return (
                            <tr key={item.id} className="hover:bg-blue-50/30 transition-colors duration-150 group">
                              <td className="px-4 py-3.5">
                                <div className="flex items-center gap-3">
                                  <div className={`w-8 h-8 rounded-lg ${colorClass} flex items-center justify-center shrink-0`}>
                                    <Tag className="w-4 h-4" />
                                  </div>
                                  <span className="font-medium text-gray-900 truncate max-w-[150px]">{item.name || "—"}</span>
                                </div>
                              </td>
                              <td className="px-4 py-3.5 text-sm text-gray-600 truncate max-w-[200px]">{item.description || "—"}</td>
                              <td className="px-4 py-3.5">
                                <Badge className="bg-blue-50 text-blue-700 border-blue-200 text-xs">{itemCount}</Badge>
                              </td>
                              <td className="px-4 py-3.5 text-right">
                                <div className="flex items-center justify-end gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                                  <button onClick={() => { setSelectedCategory(item); setDetailsModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="View">
                                    <Eye className="w-4 h-4" />
                                  </button>
                                  <button onClick={() => { setModalMode("edit"); setSelectedCategory(item); setCategoryFormData({ name: item.name || "", description: item.description || "", color: item.color || "default" }); setCategoryModalOpen(true); }} className="p-2 rounded-lg hover:bg-blue-50 text-gray-500 hover:text-blue-600 transition-all" title="Edit">
                                    <Edit className="w-4 h-4" />
                                  </button>
                                  <button onClick={() => setDeletingItem(item)} className="p-2 rounded-lg hover:bg-rose-50 text-gray-500 hover:text-rose-600 transition-all" title="Delete">
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        }
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>

          {currentItems.length > 0 && (
            <Pagination 
              currentPage={currentPage} 
              totalPages={totalPages} 
              startIndex={startIndex} 
              itemsShown={pageItems.length} 
              totalItems={currentItems.length} 
              onPageChange={setCurrentPage} 
            />
          )}
        </Card>
      </div>

      {/* Modals */}
      <CategoryModal 
        isOpen={categoryModalOpen} 
        onClose={() => { setCategoryModalOpen(false); setSelectedCategory(null); }} 
        mode={modalMode} 
        formData={categoryFormData} 
        setFormData={setCategoryFormData} 
        onSave={handleSaveCategory} 
        loading={saving} 
      />
      <MenuItemModal 
        isOpen={menuModalOpen} 
        onClose={() => { setMenuModalOpen(false); setSelectedItem(null); }} 
        mode={modalMode} 
        formData={menuFormData} 
        setFormData={setMenuFormData} 
        onSave={handleSaveMenuItem} 
        loading={saving} 
        categories={categories} 
      />
      <OrderModal 
        isOpen={orderModalOpen} 
        onClose={() => { setOrderModalOpen(false); setOrderFormData({ menu_item: "", quantity: 1, student: "", status: "placed" }); }} 
        formData={orderFormData} 
        setFormData={setOrderFormData} 
        onSave={handleAddOrder} 
        loading={saving} 
        menuItems={menuItems} 
      />
      <ViewDetailsModal 
        isOpen={detailsModalOpen} 
        onClose={() => { setDetailsModalOpen(false); setSelectedItem(null); setSelectedOrder(null); setSelectedCategory(null); }} 
        item={selectedItem || selectedOrder || selectedCategory} 
        type={activeTab} 
      />
      <UpdateOrderStatusModal 
        isOpen={statusModalOpen} 
        onClose={() => { setStatusModalOpen(false); setSelectedOrder(null); }} 
        order={selectedOrder} 
        onUpdate={handleUpdateOrderStatus} 
        loading={saving} 
      />

      {/* Delete Confirmation */}
      {deletingItem && (
        <ConfirmDialog 
          open={true} 
          title={`Delete ${activeTab === "menu" ? "Menu Item" : activeTab === "orders" ? "Order" : "Category"}`} 
          message={
            activeTab === "menu" ? `Are you sure you want to delete "${deletingItem.name}"?` : 
            activeTab === "orders" ? `Are you sure you want to delete this order for "${getMenuItemName(deletingItem.menu_item)}"?` : 
            `Are you sure you want to delete "${deletingItem.name}"?`
          } 
          confirmLabel="Delete" 
          onConfirm={handleDelete} 
          onCancel={() => setDeletingItem(null)} 
          loading={saving} 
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

export default Canteen;