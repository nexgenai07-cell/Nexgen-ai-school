import { Utensils, ShoppingCart, X, Tag } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatCurrency, formatDate, getStatusColor, getStatusLabel } from "./utils";
import { ORDER_STATUS, CATEGORY_COLORS } from "./constants";

// --- View Details Modal ------------------------------------------------
const ViewDetailsModal = ({ isOpen, onClose, item, type }) => {
  if (!isOpen || !item) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg flex items-center gap-2">
            {type === "menu" ? <Utensils className="w-4 h-4 sm:w-5 sm:h-5 text-orange-600" /> : 
             type === "order" ? <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" /> : 
             <Tag className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600" />}
            {type === "menu" ? "Menu Item Details" : type === "order" ? "Order Details" : "Category Details"}
          </h3>
          <button onClick={onClose} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <div className="p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {type === "menu" && (
              <>
                <div><p className="text-xs text-gray-500">Name</p><p className="font-medium text-gray-800 break-words">{item.name || "—"}</p></div>
                <div><p className="text-xs text-gray-500">Category</p><p className="font-medium text-gray-800 break-words">{item.category?.name || item.category || "—"}</p></div>
                <div><p className="text-xs text-gray-500">Price</p><p className="font-medium text-gray-800">{formatCurrency(item.price)}</p></div>
                <div><p className="text-xs text-gray-500">Stock</p><p className="font-medium text-gray-800">{item.stock || 0}</p></div>
                <div className="col-span-1 sm:col-span-2"><p className="text-xs text-gray-500">Status</p><Badge className={getStatusColor(item.is_available !== false, item.stock || 0)}>{getStatusLabel(item.is_available !== false, item.stock || 0)}</Badge></div>
                <div className="col-span-1 sm:col-span-2"><p className="text-xs text-gray-500">Description</p><p className="text-gray-600 break-words">{item.description || "—"}</p></div>
              </>
            )}
            {type === "order" && (
              <>
                <div><p className="text-xs text-gray-500">Item</p><p className="font-medium text-gray-800 break-words">{item.menu_item?.name || "—"}</p></div>
                <div><p className="text-xs text-gray-500">Student</p><p className="font-medium text-gray-800 break-words">{item.student?.name || item.student || "—"}</p></div>
                <div><p className="text-xs text-gray-500">Quantity</p><p className="font-medium text-gray-800">{item.quantity || 1}</p></div>
                <div><p className="text-xs text-gray-500">Total</p><p className="font-medium text-gray-800">{formatCurrency(item.total_amount || item.price || 0)}</p></div>
                <div><p className="text-xs text-gray-500">Status</p><Badge className={ORDER_STATUS[item.status]?.color || "bg-gray-50 text-gray-700 border-gray-200"}>{item.status ? ORDER_STATUS[item.status]?.label || item.status : "—"}</Badge></div>
                <div><p className="text-xs text-gray-500">Date</p><p className="font-medium text-gray-800">{formatDate(item.order_date || item.created_at)}</p></div>
              </>
            )}
            {type === "category" && (
              <>
                <div><p className="text-xs text-gray-500">Name</p><p className="font-medium text-gray-800 break-words">{item.name || "—"}</p></div>
                <div><p className="text-xs text-gray-500">Color</p><Badge className={`${CATEGORY_COLORS[item.color] || CATEGORY_COLORS.default}`}>{item.color || "Default"}</Badge></div>
                <div className="col-span-1 sm:col-span-2"><p className="text-xs text-gray-500">Description</p><p className="text-gray-600 break-words">{item.description || "—"}</p></div>
              </>
            )}
          </div>
        </div>
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex justify-end bg-gray-50/50 rounded-b-2xl">
          <button onClick={onClose} className="w-full sm:w-auto px-4 py-2 sm:py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">Close</button>
        </div>
      </div>
    </div>
  );
};

export default ViewDetailsModal;
