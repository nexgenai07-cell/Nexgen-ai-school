/**
 * Update order status modal view.
 */

import { useState, useEffect } from "react";
import { X, RefreshCw, CheckCircle } from "lucide-react";

// --- Update Order Status Modal
const UpdateOrderStatusModal = ({ isOpen, onClose, order, onUpdate, loading }) => {
  const [status, setStatus] = useState(order?.status || "placed");
  
  useEffect(() => {
    if (order) {
      setStatus(order.status || "placed");
    }
  }, [order]);
  
  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-4 sm:p-6 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg">Update Order Status</h3>
          <button onClick={onClose} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors"><X className="w-4 h-4 sm:w-5 sm:h-5" /></button>
        </div>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Status</label>
            <select 
              value={status} 
              onChange={(e) => setStatus(e.target.value)} 
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            >
              <option value="placed">Placed</option>
              <option value="preparing">Preparing</option>
              <option value="ready">Ready</option>
              <option value="served">Served</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-2 mt-6 pt-4 border-t border-gray-100">
          <button onClick={onClose} disabled={loading} className="w-full sm:flex-1 px-4 py-2 sm:py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50">Cancel</button>
          <button onClick={() => onUpdate(order.id, status)} disabled={loading || status === order.status} className="w-full sm:flex-1 px-4 py-2 sm:py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2">
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />} Update Status
          </button>
        </div>
      </div>
    </div>
  );
};

export default UpdateOrderStatusModal;
