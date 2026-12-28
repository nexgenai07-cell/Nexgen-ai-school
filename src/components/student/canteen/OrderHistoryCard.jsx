/**
 * Order history card view.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Calendar, Clock, CheckCircle, RefreshCw, Receipt, ChefHat, XCircle, User, Clock as ClockIcon } from "lucide-react";
import { getCategoryIcon } from "./utils";

// ─── Order History Card

/**
 * Renders the order history card component.
 */
function OrderHistoryCard({ order }) {
  const [isExpanded, setIsExpanded] = useState(false);

  /**
   * Helper that handles format date.
   */
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "N/A";
    }
  };

  /**
   * Helper that handles format price.
   */
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price || 0);
  };

  /**
   * Loads status config.
   */
  const getStatusConfig = (status) => {
    const map = {
      placed: { color: "bg-blue-100 text-blue-700 border-blue-200", icon: Clock, label: "Placed" },
      preparing: { color: "bg-yellow-100 text-yellow-700 border-yellow-200", icon: ChefHat, label: "Preparing" },
      ready: { color: "bg-purple-100 text-purple-700 border-purple-200", icon: CheckCircle, label: "Ready" },
      served: { color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle, label: "Served" },
      cancelled: { color: "bg-red-100 text-red-700 border-red-200", icon: XCircle, label: "Cancelled" },
    };
    return map[status?.toLowerCase()] || map.placed;
  };

  const statusConfig = getStatusConfig(order.status);
  const StatusIcon = statusConfig.icon;

  // Get order items with proper data
  const orderItems = order.items || order.order_items || [];

  // Calculate total items count
  const totalItems = orderItems.reduce((sum, item) => sum + (item.quantity || 0), 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-all"
    >
      <div className="p-4 cursor-pointer" onClick={() => setIsExpanded(!isExpanded)}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <div className="h-10 w-10 rounded-xl bg-gray-100 flex items-center justify-center flex-shrink-0">
              <Receipt className="h-5 w-5 text-gray-600" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-sm font-semibold text-gray-900">
                  Order #{order.id || 'N/A'}
                </p>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusConfig.color}`}>
                  <StatusIcon className="h-3 w-3" />
                  {statusConfig.label}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-0.5">
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(order.order_date || order.created_at)}
                </span>
                <span className="font-semibold text-gray-900">
                  {formatPrice(order.total_amount)}
                </span>
                {order.student_name && (
                  <span className="flex items-center gap-1 text-gray-400">
                    <User className="h-3 w-3" />
                    {order.student_name}
                  </span>
                )}
                {totalItems > 0 && (
                  <span className="text-gray-400">• {totalItems} items</span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2 self-start sm:self-center">
            <span className="text-xs text-gray-400">
              {isExpanded ? "Hide details" : "Show details"}
            </span>
            <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4">
              <div className="pt-3 border-t border-gray-100 space-y-3">
                {/* Order Details Header*/}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500">Order ID</p>
                    <p className="text-sm font-semibold text-gray-900">#{order.id || 'N/A'}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500">Status</p>
                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusConfig.color}`}>
                      <StatusIcon className="h-3 w-3" />
                      {statusConfig.label}
                    </span>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-3 text-center">
                    <p className="text-xs text-gray-500">Total Amount</p>
                    <p className="text-sm font-bold text-blue-600">{formatPrice(order.total_amount)}</p>
                  </div>
                </div>

                {/* Order Items*/}
                {orderItems.length > 0 ? (
                  <div>
                    <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">
                      Order Items ({totalItems} items)
                    </p>
                    <div className="space-y-1.5">
                      {orderItems.map((item, idx) => {
                        const CategoryIcon = getCategoryIcon(item.category_name || item.category?.name);
                        return (
                          <div key={idx} className="flex items-center justify-between text-sm py-2 px-3 rounded-lg hover:bg-gray-50 transition-colors">
                            <div className="flex items-center gap-2 min-w-0">
                              <div className="h-8 w-8 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                                <CategoryIcon className="h-4 w-4 text-blue-600" />
                              </div>
                              <div className="min-w-0">
                                <p className="text-gray-700 truncate">{item.item_name || item.name || `Item ${idx + 1}`}</p>
                                <p className="text-xs text-gray-400">Qty: {item.quantity}</p>
                              </div>
                            </div>
                            <span className="text-gray-900 font-medium flex-shrink-0">
                              {formatPrice(item.price)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 italic">No items details available</p>
                )}

                {/* Additional Details*/}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {order.created_at && (
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <ClockIcon className="h-3.5 w-3.5" />
                      <span>Ordered: {formatDate(order.created_at)}</span>
                    </div>
                  )}
                  {order.updated_at && order.updated_at !== order.created_at && (
                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Updated: {formatDate(order.updated_at)}</span>
                    </div>
                  )}
                </div>

                {order.notes && (
                  <div className="mt-2 p-2 bg-gray-50 rounded-lg">
                    <p className="text-xs text-gray-500">
                      <span className="font-medium">Note:</span> {order.notes}
                    </p>
                  </div>
                )}

                {/* Order Summary*/}
                <div className="mt-2 pt-2 border-t border-gray-100 flex justify-between text-sm font-semibold">
                  <span className="text-gray-700">Total</span>
                  <span className="text-gray-900">{formatPrice(order.total_amount)}</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default OrderHistoryCard;
