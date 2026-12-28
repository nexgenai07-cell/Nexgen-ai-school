import { Clock, CheckCircle, XCircle } from "lucide-react";

// --- API Endpoints ------------------------------------------------------
export const CATEGORIES_API = "/canteen/categories/";

export const MENU_ITEMS_API = "/canteen/menu-items/";

export const ORDER_ITEMS_API = "/canteen/order-items/";

export const ORDER_STATUS = {
  placed: { label: "Placed", color: "bg-blue-50 text-blue-700 border-blue-200" },
  preparing: { label: "Preparing", color: "bg-yellow-50 text-yellow-700 border-yellow-200" },
  ready: { label: "Ready", color: "bg-green-50 text-green-700 border-green-200" },
  served: { label: "Served", color: "bg-purple-50 text-purple-700 border-purple-200" },
  cancelled: { label: "Cancelled", color: "bg-red-50 text-red-700 border-red-200" },
};

export const ORDER_STATUS_ICONS = {
  placed: <Clock className="w-3 h-3 mr-1" />,
  preparing: <Clock className="w-3 h-3 mr-1" />,
  ready: <CheckCircle className="w-3 h-3 mr-1" />,
  served: <CheckCircle className="w-3 h-3 mr-1" />,
  cancelled: <XCircle className="w-3 h-3 mr-1" />,
};

export const CATEGORY_COLORS = {
  food: "bg-orange-50 text-orange-700 border-orange-200",
  beverages: "bg-blue-50 text-blue-700 border-blue-200",
  snacks: "bg-yellow-50 text-yellow-700 border-yellow-200",
  desserts: "bg-purple-50 text-purple-700 border-purple-200",
  meals: "bg-green-50 text-green-700 border-green-200",
  default: "bg-gray-50 text-gray-700 border-gray-200",
};
