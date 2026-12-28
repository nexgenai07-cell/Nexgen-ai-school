/**
 * Route map view.
 */

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, ChevronDown, Map } from "lucide-react";

// ─── Route Map

/**
 * Renders the route map component.
 */
function RouteMap({ route }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  if (!route) return null;

  const stops = route.stops || [];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-300"
    >
      <div 
        className="p-5 cursor-pointer hover:bg-gray-50/50 transition-colors"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-indigo-50 to-indigo-100/30 flex items-center justify-center">
              <Map className="h-5 w-5 text-indigo-600" />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-800">{route.name}</h3>
              <p className="text-xs text-gray-500">
                {route.start_point || "Start"} → {route.end_point || "End"}
              </p>
            </div>
          </div>
          <ChevronDown className={`h-5 w-5 text-gray-400 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`} />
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
            <div className="px-5 pb-5">
              <div className="relative pl-8 space-y-4">
                {/* Start*/}
                <div className="relative">
                  <div className="absolute -left-8 top-1.5 h-5 w-5 rounded-full bg-emerald-500 ring-4 ring-emerald-100" />
                  <div className="absolute left-[-2px] top-7 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500 to-gray-200" />
                  <p className="text-sm font-semibold text-gray-800">
                    {route.start_point || "Start"}
                  </p>
                  <p className="text-xs text-gray-500">Departure Point</p>
                </div>

                {/* Stops*/}
                {stops.map((stop, idx) => (
                  <div key={stop.id || idx} className="relative">
                    <div className="absolute -left-8 top-1.5 h-4 w-4 rounded-full bg-blue-400 ring-4 ring-blue-100" />
                    {idx < stops.length - 1 && (
                      <div className="absolute left-[-2px] top-7 bottom-0 w-0.5 bg-gray-200" />
                    )}
                    <p className="text-sm font-medium text-gray-700">
                      {stop.name || `Stop ${idx + 1}`}
                    </p>
                    {stop.arrival_time && (
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {stop.arrival_time}
                      </p>
                    )}
                  </div>
                ))}

                {/* End*/}
                <div className="relative">
                  <div className="absolute -left-8 top-1.5 h-5 w-5 rounded-full bg-rose-500 ring-4 ring-rose-100" />
                  <p className="text-sm font-semibold text-gray-800">
                    {route.end_point || "End"}
                  </p>
                  <p className="text-xs text-gray-500">Destination</p>
                </div>
              </div>

              {/* Route Stats*/}
              <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-3 gap-3">
                <div className="text-center">
                  <p className="text-xs text-gray-500">Stops</p>
                  <p className="text-sm font-semibold text-gray-800">{stops.length}</p>
                </div>
                {route.distance && (
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Distance</p>
                    <p className="text-sm font-semibold text-gray-800">{route.distance} km</p>
                  </div>
                )}
                {route.duration && (
                  <div className="text-center">
                    <p className="text-xs text-gray-500">Duration</p>
                    <p className="text-sm font-semibold text-gray-800">{route.duration}</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default RouteMap;
