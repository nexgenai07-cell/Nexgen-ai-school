/**
 * Menu item card view.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Plus, Minus, Layers, XCircle } from "lucide-react";
import { getCategoryIcon } from "./utils";

// ─── Menu Item Card

/**
 * Renders the menu item card component.
 */
function MenuItemCard({ item, onAddToCart, isInCart }) {
  const [quantity, setQuantity] = useState(isInCart ? 1 : 0);
  const [isHovered, setIsHovered] = useState(false);
  const [showDetails, setShowDetails] = useState(false);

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
   * Event handler for add.
   */
  const handleAdd = () => {
    const newQty = quantity + 1;
    setQuantity(newQty);
    onAddToCart(item, newQty);
  };

  /**
   * Event handler for remove.
   */
  const handleRemove = () => {
    const newQty = Math.max(0, quantity - 1);
    setQuantity(newQty);
    onAddToCart(item, newQty);
  };

  const CategoryIcon = getCategoryIcon(item.category?.name);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -4 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className={`group bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 ${
        isHovered ? "shadow-xl border-blue-200" : "shadow-sm"
      }`}
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          <div className="relative">
            <div className={`h-12 w-12 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
              isHovered ? "scale-110" : "scale-100"
            }`}>
              <CategoryIcon className="h-6 w-6 text-blue-600" />
            </div>
            {item.is_available && (
              <div className="absolute -top-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white animate-pulse" />
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <h4 className="text-base font-semibold text-gray-900 truncate">
                  {item.name}
                </h4>
                <div className="flex flex-wrap items-center gap-2 mt-0.5">
                  {item.category?.name && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                      <Layers className="h-3 w-3" />
                      {item.category.name}
                    </span>
                  )}
                  <span className="text-sm font-bold text-blue-600">
                    {formatPrice(item.price)}
                  </span>
                </div>
              </div>
              <div className="flex-shrink-0">
                {item.is_available ? (
                  <div className="flex items-center gap-1.5">
                    {quantity > 0 ? (
                      <div className="flex items-center gap-1 bg-gray-50 rounded-lg p-1 border border-gray-200">
                        <button
                          onClick={handleRemove}
                          className="p-1 rounded-md hover:bg-red-50 text-red-500 transition-all"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-5 text-center text-sm font-semibold text-gray-900">
                          {quantity}
                        </span>
                        <button
                          onClick={handleAdd}
                          className="p-1 rounded-md hover:bg-emerald-50 text-emerald-500 transition-all"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={handleAdd}
                        className="relative px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg transition-all duration-300 shadow-sm hover:shadow-lg hover:shadow-blue-500/20 hover:scale-105 active:scale-95"
                      >
                        <span className="flex items-center gap-1.5">
                          <Plus className="h-3.5 w-3.5" />
                          Add
                        </span>
                      </button>
                    )}
                  </div>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs text-red-500 bg-red-50 px-2 py-1 rounded-lg">
                    <XCircle className="h-3 w-3" />
                    Unavailable
                  </span>
                )}
              </div>
            </div>

            {item.description && (
              <p className="text-xs text-gray-500 mt-1.5">
                {item.description}
              </p>
            )}

            {item.details && (
              <button
                onClick={() => setShowDetails(!showDetails)}
                className="mt-2 text-xs text-blue-600 hover:text-blue-700 flex items-center gap-1"
              >
                {showDetails ? 'Less' : 'More'} details
                <ChevronDown className={`h-3 w-3 transition-transform ${showDetails ? 'rotate-180' : ''}`} />
              </button>
            )}

            <AnimatePresence>
              {showDetails && item.details && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-2 p-3 bg-gray-50 rounded-lg text-xs text-gray-600">
                    {item.details}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default MenuItemCard;
