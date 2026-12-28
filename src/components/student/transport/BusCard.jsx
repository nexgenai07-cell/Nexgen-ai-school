/**
 * Bus card view.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bus, MapPin, CheckCircle, XCircle, AlertCircle, ChevronDown, Route, Eye, UserCircle } from "lucide-react";
import { getBusNumber, getStudentName, getPickupStopName, getDropStopName, getRouteName } from "./utils";

// ─── Bus Card

/**
 * Renders the bus card component.
 */
function BusCard({ busStudent, route, routes, onViewDetails, index }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const busNumber = getBusNumber(busStudent);
  const studentName = getStudentName(busStudent);
  const pickupStop = getPickupStopName(busStudent);
  const dropStop = getDropStopName(busStudent);
  const routeName = getRouteName(busStudent, routes);

  const bus = busStudent?.bus || {};
  const status = bus.status || "active";

  /**
   * Loads status config.
   */
  const getStatusConfig = (status) => {
    const map = {
      active: { color: "bg-emerald-100 text-emerald-700", icon: CheckCircle, label: "Active" },
      inactive: { color: "bg-gray-100 text-gray-700", icon: XCircle, label: "Inactive" },
      maintenance: { color: "bg-amber-100 text-amber-700", icon: AlertCircle, label: "Maintenance" },
      full: { color: "bg-rose-100 text-rose-700", icon: AlertCircle, label: "Full" },
    };
    return map[status?.toLowerCase()] || map.active;
  };

  const statusConfig = getStatusConfig(status);
  const StatusIcon = statusConfig.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index * 0.05, 0.3) }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-indigo-200"
    >
      <div className="p-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
          {/* Left: Bus Info*/}
          <div className="flex items-start gap-3 min-w-0 flex-1">
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100/30 flex items-center justify-center flex-shrink-0">
              <Bus className="h-6 w-6 text-indigo-600" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="text-base font-semibold text-gray-800 truncate">
                  {busNumber}
                </h4>
                <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${statusConfig.color}`}>
                  <StatusIcon className="h-3 w-3" />
                  {statusConfig.label}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-1">
                <span className="flex items-center gap-1">
                  <UserCircle className="h-3.5 w-3.5" />
                  {studentName}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {pickupStop} → {dropStop}
                </span>
                {routeName !== "N/A" && (
                  <span className="flex items-center gap-1">
                    <Route className="h-3.5 w-3.5" />
                    {routeName}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right: Actions*/}
          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-indigo-700 bg-indigo-50 rounded-xl hover:bg-indigo-100 transition-all"
            >
              {isExpanded ? "Less" : "More"}
              <ChevronDown className={`h-4 w-4 transition-transform ${isExpanded ? "rotate-180" : ""}`} />
            </button>
            <button
              onClick={() => onViewDetails(busStudent)}
              className="p-2 rounded-xl hover:bg-gray-100 transition-all"
              title="View Details"
            >
              <Eye className="h-4 w-4 text-gray-400 hover:text-gray-600 transition-colors" />
            </button>
          </div>
        </div>

        {/* Expanded Details*/}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-100">
                  <p className="text-xs text-emerald-700 font-medium">Pickup Stop</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{pickupStop}</p>
                </div>
                <div className="bg-rose-50 rounded-xl p-3 border border-rose-100">
                  <p className="text-xs text-rose-700 font-medium">Dropoff Stop</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{dropStop}</p>
                </div>
                {routeName !== "N/A" && (
                  <div className="bg-purple-50 rounded-xl p-3 border border-purple-100">
                    <p className="text-xs text-purple-700 font-medium">Route</p>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{routeName}</p>
                  </div>
                )}
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-500 font-medium">Student</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{studentName}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-500 font-medium">Bus Number</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5">{busNumber}</p>
                </div>
                <div className="bg-gray-50 rounded-xl p-3">
                  <p className="text-xs text-gray-500 font-medium">Status</p>
                  <p className="text-sm font-semibold text-gray-800 mt-0.5 capitalize">{status}</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default BusCard;
