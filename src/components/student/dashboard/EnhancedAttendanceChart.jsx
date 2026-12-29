/**
 * Enhanced attendance chart view.
 */

import { styleRef } from "@/utils/styleRef";
import { EmptyState } from "@/components/shared/ListState";
import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { Clock, CheckCircle, XCircle, BarChart3, List } from "lucide-react";

// ─── Enhanced Attendance Chart

/**
 * Renders the enhanced attendance chart component.
 */
function EnhancedAttendanceChart({ data, totalDays, presentDays, absentDays, lateDays }) {
  const [filter, setFilter] = useState("all");
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [viewMode, setViewMode] = useState("chart");

  const filterOptions = [
    { label: "All", value: "all", icon: BarChart3 },
    { label: "Present", value: "present", icon: CheckCircle },
    { label: "Absent", value: "absent", icon: XCircle },
    { label: "Late", value: "late", icon: Clock },
  ];

  const filteredData = useMemo(() => {
    if (!data || data.length === 0) return [];
    
    if (filter === "all") return data;
    
    return data.filter(item => {
      if (filter === "present") return item.status === "present";
      if (filter === "absent") return item.status === "absent";
      if (filter === "late") return item.status === "late";
      return true;
    });
  }, [data, filter]);

  const statusColors = {
    present: "bg-emerald-500",
    absent: "bg-rose-500",
    late: "bg-amber-500",
  };

  const statusGradients = {
    present: "linear-gradient(180deg, #10b981, #059669)",
    absent: "linear-gradient(180deg, #f43f5e, #e11d48)",
    late: "linear-gradient(180deg, #f59e0b, #d97706)",
  };

  /**
   * Loads status label.
   */
  const getStatusLabel = (status) => {
    const map = {
      present: "Present",
      absent: "Absent",
      late: "Late",
    };
    return map[status] || status;
  };

  if (!data || data.length === 0) {
    return (
      <EmptyState icon={BarChart3} title="No attendance data available" description="Attendance records will appear here" />
    );
  }

  return (
    <div>
      {/* Filter Bar*/}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-gray-100 rounded-xl p-1">
            {filterOptions.map((option) => {
              const Icon = option.icon;
              const isActive = filter === option.value;
              return (
                <button
                  key={option.value}
                  onClick={() => setFilter(option.value)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    isActive
                      ? "bg-white text-gray-900 shadow-sm"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* View toggle*/}
          <div className="flex bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setViewMode("chart")}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "chart" ? "bg-white shadow-sm" : "text-gray-400"
              }`}
            >
              <BarChart3 className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-1.5 rounded-lg transition-all ${
                viewMode === "list" ? "bg-white shadow-sm" : "text-gray-400"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>

          {/* Stats summary*/}
          <div className="flex items-center gap-3 px-3 py-1.5 bg-gray-50 rounded-xl">
            <span className="flex items-center gap-1 text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-gray-600">{presentDays}</span>
            </span>
            <span className="flex items-center gap-1 text-xs">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-gray-600">{absentDays}</span>
            </span>
            {lateDays > 0 && (
              <span className="flex items-center gap-1 text-xs">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span className="text-gray-600">{lateDays}</span>
              </span>
            )}
            <span className="text-xs text-gray-400">
              Total: {totalDays}
            </span>
          </div>
        </div>
      </div>

      {/* Chart View*/}
      {viewMode === "chart" && (
        <div className="relative">
          <div className="h-56 flex items-end gap-2">
            {filteredData.map((item, index) => {
              const maxValue = Math.max(...data.map(d => d.percentage || 0), 1);
              const height = Math.max((item.percentage || 0) / maxValue * 180, 4);
              const status = item.status || "present";
              const isHovered = hoveredIndex === index;
              
              return (
                <div
                  key={index}
                  className="flex-1 flex flex-col items-center gap-2"
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                >
                  <div className="relative w-full group">
                    {/* Tooltip*/}
                    <div className={`absolute -top-12 left-1/2 -translate-x-1/2 bg-gray-800 text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 ${
                      isHovered ? "opacity-100 scale-100" : "opacity-0 scale-95"
                    }`}>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{item.month || `Day ${index + 1}`}</span>
                        <span className="text-gray-400">|</span>
                        <span className="font-bold">{item.percentage || 0}%</span>
                        <span className="text-gray-400">|</span>
                        <span className={`${
                          status === "present" ? "text-emerald-400" :
                          status === "absent" ? "text-rose-400" :
                          "text-amber-400"
                        }`}>
                          {getStatusLabel(status)}
                        </span>
                      </div>
                      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-gray-800 rotate-45" />
                    </div>

                    {/* Bar*/}
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${height}px` }}
                      transition={{ duration: 0.8, delay: index * 0.05, ease: "easeOut" }}
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        isHovered ? "opacity-100 scale-y-105" : "opacity-90"
                      } ${height > 0 ? "[min-height:4px]!" : "[min-height:0px]!"}`}
                      ref={styleRef({ height: `${height}px`, background: statusGradients[status] || statusGradients.present })}
                    />
                  </div>
                  <span className="text-[10px] font-medium text-gray-500">
                    {item.month?.slice(0, 3) || `D${index + 1}`}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Legend*/}
          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-4 border-t border-gray-100">
            {filter === "all" ? (
              <>
                <span className="flex items-center gap-1.5 text-xs text-gray-600">
                  <span className="w-3 h-3 rounded-full bg-emerald-500" />
                  Present ({presentDays})
                </span>
                <span className="flex items-center gap-1.5 text-xs text-gray-600">
                  <span className="w-3 h-3 rounded-full bg-rose-500" />
                  Absent ({absentDays})
                </span>
                {lateDays > 0 && (
                  <span className="flex items-center gap-1.5 text-xs text-gray-600">
                    <span className="w-3 h-3 rounded-full bg-amber-500" />
                    Late ({lateDays})
                  </span>
                )}
              </>
            ) : (
              <span className="text-xs text-gray-500">
                Showing {filteredData.length} {filter} records
              </span>
            )}
            <span className="text-xs text-gray-400">
              {Math.round(data.reduce((sum, d) => sum + (d.percentage || 0), 0) / (data.length || 1))}% Average
            </span>
          </div>
        </div>
      )}

      {/* List View*/}
      {viewMode === "list" && (
        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {filteredData.map((item, index) => {
            const status = item.status || "present";
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-2 h-2 rounded-full ${statusColors[status] || statusColors.present}`} />
                  <span className="text-sm font-medium text-gray-700">
                    {item.month || `Day ${index + 1}`}
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`text-xs font-semibold ${
                    status === "present" ? "text-emerald-600" :
                    status === "absent" ? "text-rose-600" :
                    "text-amber-600"
                  }`}>
                    {getStatusLabel(status)}
                  </span>
                  <span className="text-sm font-bold text-gray-800">
                    {item.percentage || 0}%
                  </span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default EnhancedAttendanceChart;
