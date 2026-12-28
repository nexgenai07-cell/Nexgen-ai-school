// src/modules/student/pages/Canteen.jsx

/**
 * ============================================
 * STUDENT CANTEEN PAGE - FULLY FUNCTIONAL
 * ============================================
 * 
 * Purpose: Browse menu, place orders, and view order history
 * Used by: Student module routes
 * 
 * Features:
 * - View menu items with real API data
 * - Filter by category
 * - Search menu items
 * - Add items to cart
 * - Place orders
 * - View order history with ALL details
 * - Category icons based on category name
 * - Responsive design
 * - Toast notifications
 * - Loading states
 * 
 * API Endpoints:
 * - GET /api/canteen/menu-items/ - Get menu items
 * - GET /api/canteen/categories/ - Get categories
 * - GET /api/canteen/order-items/ - Get orders (Order History)
 * - POST /api/canteen/order-items/ - Create order
 * - GET /api/canteen/order-items/{id}/ - Get single order details
 * 
 * USAGE OF NEW API FIELDS:
 * - category_name from menu-items
 * - student_name from order-items
 * - item_name from order-items
 * 
 * Usage:
 * <Route path="/student/canteen" element={<Canteen />} />
 * ============================================
 */

import Pagination from "@/components/shared/Pagination";
import { usePagination } from "@/hooks/usePagination";
import { useDebounce } from "@/hooks/useDebounce";
import { useEffect, useState, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { Utensils, ShoppingCart, Search, Filter, ChevronDown, Clock, AlertCircle, RefreshCw, Wallet, Receipt, XCircle } from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

import {
  fetchMenuItems,
  fetchCategories,
  fetchOrders,
  createOrder,
} from "@/store/student/studentThunks";
import {
  selectStudentMenuItems,
  selectStudentCategories,
  selectStudentOrders,
  selectStudentLoading,
  selectStudentSubmitting,
  selectStudentError,
} from "@/store/student/studentSlice";
import { getCategoryIcon } from "@/components/student/canteen/utils";
import Toast from "@/components/student/canteen/Toast";
import PremiumStatCard from "@/components/student/canteen/PremiumStatCard";
import MenuItemCard from "@/components/student/canteen/MenuItemCard";
import CartSidebar from "@/components/student/canteen/CartSidebar";
import OrderHistoryCard from "@/components/student/canteen/OrderHistoryCard";
import PremiumEmptyState from "@/components/student/canteen/PremiumEmptyState";


// ─── Main Component ────────────────────────────────────────────────────

function Canteen() {
  const dispatch = useDispatch();
  const menuItems = useSelector(selectStudentMenuItems);
  const categories = useSelector(selectStudentCategories);
  const orders = useSelector(selectStudentOrders);
  const loading = useSelector(selectStudentLoading);
  const submitting = useSelector(selectStudentSubmitting);
  const error = useSelector(selectStudentError);

  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [filterCategory, setFilterCategory] = useState("all");
  const [showFilters, setShowFilters] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const debouncedSearchTerm = useDebounce(searchTerm);
  const [toast, setToast] = useState(null);

  // ─── Load Data ──────────────────────────────────────────────────────

  const loadData = async () => {
    try {
      await Promise.all([
        dispatch(fetchMenuItems()),
        dispatch(fetchCategories()),
        dispatch(fetchOrders()),
      ]);
    } catch (err) {
      console.error("❌ Error loading canteen data:", err);
    }
  };

  useEffect(() => {
    loadData();
  }, [dispatch]);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData();
    setIsRefreshing(false);
  };

  // ─── Stats ──────────────────────────────────────────────────────────

  const stats = useMemo(() => {
    const totalItems = menuItems?.length || 0;
    const availableItems = menuItems?.filter((item) => item.is_available).length || 0;
    const totalOrders = orders?.length || 0;
    const activeOrders = orders?.filter((o) => 
      o.status?.toLowerCase() !== "served" && o.status?.toLowerCase() !== "cancelled"
    ).length || 0;
    const totalSpent = orders?.reduce((sum, o) => sum + (parseFloat(o.total_amount) || 0), 0) || 0;

    return { totalItems, availableItems, totalOrders, activeOrders, totalSpent };
  }, [menuItems, orders]);

  // ─── Filter Menu Items ─────────────────────────────────────────────

  const filteredItems = useMemo(() => {
    if (!menuItems) return [];
    
    let filtered = menuItems.filter((item) => {
      const matchesCategory = filterCategory === "all" || 
        (item.category?.id === parseInt(filterCategory) || 
         item.category?.name?.toLowerCase() === filterCategory);
      const matchesSearch = debouncedSearchTerm === "" || 
        item.name?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        item.description?.toLowerCase().includes(debouncedSearchTerm.toLowerCase()) ||
        item.category?.name?.toLowerCase().includes(debouncedSearchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });

    filtered.sort((a, b) => {
      if (a.is_available && !b.is_available) return -1;
      if (!a.is_available && b.is_available) return 1;
      return 0;
    });

    return filtered;
  }, [menuItems, filterCategory, debouncedSearchTerm]);
  const itemsPages = usePagination(filteredItems);

  // ─── Cart Functions ─────────────────────────────────────────────────

  const handleAddToCart = (item, quantity) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        if (quantity === 0) {
          return prev.filter(i => i.id !== item.id);
        }
        return prev.map(i => 
          i.id === item.id ? { ...i, quantity } : i
        );
      }
      if (quantity > 0) {
        setToast({ message: `${item.name} added to cart!`, type: "success" });
        return [...prev, { ...item, quantity }];
      }
      return prev;
    });
  };

  const handleUpdateQuantity = (itemId, quantity) => {
    setCart(prev => {
      if (quantity <= 0) {
        return prev.filter(i => i.id !== itemId);
      }
      return prev.map(i => 
        i.id === itemId ? { ...i, quantity } : i
      );
    });
  };

  const handleRemoveItem = (itemId) => {
    setCart(prev => prev.filter(i => i.id !== itemId));
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    const orderData = {
      items: cart.map(item => ({
        menu_item: item.id,
        quantity: item.quantity,
        price: item.price,
      })),
      total_amount: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0),
    };

    try {
      await dispatch(createOrder(orderData)).unwrap();
      setCart([]);
      setIsCartOpen(false);
      setToast({ message: "🎉 Order placed successfully!", type: "success" });
      await loadData();
    } catch (err) {
      console.error("Order failed:", err);
      setToast({ message: "Failed to place order. Please try again.", type: "error" });
    }
  };

  const cartItemCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  // ─── Loading State ──────────────────────────────────────────────────

  if (loading && !menuItems?.length) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  // ─── Render ──────────────────────────────────────────────────────────

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-20">
        
        <AnimatePresence>
          {toast && (
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          )}
        </AnimatePresence>

        <PageHeader
          title="Canteen"
          subtitle="Browse the menu, customize your order, and enjoy delicious meals"
          breadcrumbs={["Student", "Canteen"]}
          bgColor="bg-blue-50"
        >
          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-blue-700 bg-white/80 rounded-xl hover:bg-white transition-all disabled:opacity-50 shadow-sm"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:shadow-lg hover:shadow-blue-500/20 transition-all"
            >
              <ShoppingCart className="h-4 w-4" />
              Cart
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce">
                  {cartItemCount}
                </span>
              )}
            </button>
          </div>
        </PageHeader>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-6">
          <PremiumStatCard
            label="Menu Items"
            value={stats.totalItems}
            subtext={`${stats.availableItems} available`}
            icon={Utensils}
            color="blue"
            delay={0.05}
          />
          <PremiumStatCard
            label="Total Orders"
            value={stats.totalOrders}
            subtext="All time"
            icon={Receipt}
            color="emerald"
            delay={0.1}
          />
          <PremiumStatCard
            label="Active Orders"
            value={stats.activeOrders}
            subtext="In progress"
            icon={Clock}
            color="amber"
            delay={0.15}
          />
          <PremiumStatCard
            label="Total Spent"
            value={`$${stats.totalSpent.toFixed(0)}`}
            subtext="Lifetime"
            icon={Wallet}
            color="purple"
            delay={0.2}
          />
        </div>

        {/* Error State */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-gradient-to-r from-red-50 to-rose-50 text-red-600 p-4 rounded-xl text-center border border-red-200"
          >
            <AlertCircle className="h-8 w-8 mx-auto mb-2" />
            <p>Failed to load canteen data: {error}</p>
            <button
              onClick={handleRefresh}
              className="mt-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm shadow-sm"
            >
              Try Again
            </button>
          </motion.div>
        )}

        {/* Filters */}
        <div className="mt-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1 relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
              <input
                type="text"
                placeholder="Search menu items..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-transparent transition-all bg-white"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-1 hover:bg-gray-100 rounded-lg"
                >
                  <XCircle className="h-4 w-4" />
                </button>
              )}
            </div>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-1.5 px-4 py-2.5 text-sm font-medium rounded-xl transition-all ${
                showFilters || filterCategory !== "all"
                  ? "bg-blue-50 text-blue-700"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              <Filter size={16} />
              Categories
              {filterCategory !== "all" && (
                <span className="h-5 w-5 rounded-full bg-blue-600 text-white text-[10px] flex items-center justify-center">
                  1
                </span>
              )}
              <ChevronDown size={16} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
            </button>
          </div>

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
                    onClick={() => setFilterCategory("all")}
                    className={`px-3 py-1.5 text-xs rounded-lg transition-all ${
                      filterCategory === "all"
                        ? "bg-blue-50 text-blue-700 font-medium shadow-sm"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    All
                  </button>
                  {categories?.map((category) => {
                    const CategoryIcon = getCategoryIcon(category.name);
                    return (
                      <button
                        key={category.id}
                        onClick={() => setFilterCategory(category.name?.toLowerCase() || category.id)}
                        className={`px-3 py-1.5 text-xs rounded-lg capitalize transition-all flex items-center gap-1.5 ${
                          filterCategory === (category.name?.toLowerCase() || category.id)
                            ? "bg-blue-50 text-blue-700 font-medium shadow-sm"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        <CategoryIcon className="h-3 w-3" />
                        {category.name}
                      </button>
                    );
                  })}
                  {filterCategory !== "all" && (
                    <button
                      onClick={() => setFilterCategory("all")}
                      className="px-3 py-1.5 text-xs rounded-lg text-red-600 hover:bg-red-50 transition-all"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Menu Grid */}
        <div className="mt-6">
          {filteredItems.length === 0 ? (
            <PremiumEmptyState
              icon={Utensils}
              title={searchTerm ? "No matching items found" : "No menu items available"}
              description={
                searchTerm 
                  ? `No items found matching "${searchTerm}". Try adjusting your search.`
                  : filterCategory !== "all"
                  ? `No items in the "${filterCategory}" category. Try changing the filter.`
                  : "The canteen menu is currently empty. Check back later!"
              }
              action={searchTerm || filterCategory !== "all" ? { 
                label: "Clear Filters", 
                onClick: () => {
                  setSearchTerm("");
                  setFilterCategory("all");
                }
              } : undefined}
            />
          ) : (
            <>
<div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {itemsPages.pageItems.map((item) => (
                <MenuItemCard
                  key={item.id}
                  item={item}
                  onAddToCart={handleAddToCart}
                  isInCart={cart.some(i => i.id === item.id)}
                />
              ))}
            </div>
<Pagination {...itemsPages} />
</>
          )}
        </div>

        {/* Order History */}
        {orders && orders.length > 0 && (
          <div className="mt-8 space-y-4">
            <div className="flex items-center gap-3">
              <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                Order History
              </h2>
              <span className="text-xs font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 px-2.5 py-0.5 rounded-full">
                {orders.length}
              </span>
              <span className="text-xs text-gray-400">
                (Click on an order to view details)
              </span>
            </div>

            <div className="space-y-3">
              {orders.map((order) => (
                <OrderHistoryCard key={order.id} order={order} />
              ))}
            </div>
          </div>
        )}

        {/* Cart Sidebar */}
        <CartSidebar
          cart={cart}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onCheckout={handleCheckout}
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          submitting={submitting}
        />

        <div className="mt-8 text-center text-xs text-gray-400 border-t border-gray-100 pt-6">
          <p>© 2024 Smart School Management System • Canteen Module</p>
          <p className="mt-1">
            {stats.totalItems} menu items • {stats.totalOrders} orders placed
          </p>
        </div>
      </div>
    </div>
  );
}

export default Canteen;