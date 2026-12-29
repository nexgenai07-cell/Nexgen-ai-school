/**
 * Transport modal view.
 */

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Bus, XCircle } from "lucide-react";
import { getBusNumber, getStudentName, getPickupStopName, getDropStopName, getRouteName } from "./utils";

// ─── Transport Details Modal

/**
 * Renders the transport modal component.
 */
function TransportModal({ busStudent, routes, onClose }) {
  useEffect(() => {
    /**
     * Event handler for key down.
     */
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };

    document.body.classList.add("overflow-hidden");
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.classList.remove("overflow-hidden");
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  if (!busStudent) return null;

  const busNumber = getBusNumber(busStudent);
  const studentName = getStudentName(busStudent);
  const pickupStop = getPickupStopName(busStudent);
  const dropStop = getDropStopName(busStudent);
  const routeName = getRouteName(busStudent, routes);

  const bus = busStudent?.bus || {};
  const status = bus.status || "active";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 30 }}
        transition={{ type: "spring", damping: 25 }}
        className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header*/}
        <div className="flex-shrink-0 bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3 min-w-0 pr-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
                <Bus className="h-5 w-5 text-white" />
              </div>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold truncate">{busNumber}</h3>
                <p className="text-sm text-white/80">
                  #{String(busStudent.id || '').padStart(4, '0')}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/20 transition-colors"
            >
              <XCircle className="h-5 w-5 text-white" />
            </button>
          </div>
        </div>

        {/* Content*/}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">Student</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">{studentName}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">Status</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5 capitalize">{status}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 col-span-2">
              <p className="text-xs text-gray-500">Route</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">{routeName}</p>
            </div>
            <div className="bg-emerald-50 rounded-xl p-3 col-span-2">
              <p className="text-xs text-emerald-700 font-medium">Pickup Stop</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{pickupStop}</p>
            </div>
            <div className="bg-rose-50 rounded-xl p-3 col-span-2">
              <p className="text-xs text-rose-700 font-medium">Dropoff Stop</p>
              <p className="text-sm font-semibold text-gray-800 mt-0.5">{dropStop}</p>
            </div>
          </div>

          {bus.capacity && (
            <div className="bg-gray-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">Capacity</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">
                {bus.students_count || 0} / {bus.capacity} students
              </p>
            </div>
          )}
        </div>

        {/* Footer*/}
        <div className="flex-shrink-0 flex justify-end gap-3 border-t border-gray-100 px-6 py-4 bg-gray-50/50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-sm font-medium text-gray-600 rounded-xl border border-gray-200 hover:bg-gray-50 transition-all"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default TransportModal;
