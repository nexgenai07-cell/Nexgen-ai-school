/**
 * Details modal view.
 */

import { Bus, MapPin, Users, X, StopCircle, CalendarDays } from "lucide-react";
import Button from "@/components/ui/Button";
import { BUS_STATUS } from "./constants";
import { formatDate, formatDateTime, formatTime, getStatusBadge } from "./utils";

/**
 * Renders the details modal component.
 */
const DetailsModal = ({ isOpen, onClose, data, type }) => {
  if (!isOpen || !data) return null;

  /**
   * Helper that handles render content.
   */
  const renderContent = () => {
    switch (type) {
      case "bus":
        return (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div><p className="text-[10px] sm:text-xs text-gray-500">Bus Number</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.bus_no || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Capacity</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.capacity || 0}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Status</p><div className="mt-0.5 sm:mt-1">{getStatusBadge(data.status, BUS_STATUS)}</div></div>
            <div className="col-span-2"><p className="text-[10px] sm:text-xs text-gray-500">Created At</p><p className="text-gray-600 text-sm sm:text-base">{formatDateTime(data.created_at)}</p></div>
          </div>
        );
      case "route":
        return (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div><p className="text-[10px] sm:text-xs text-gray-500">Route Name</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.name || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Description</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.description || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Start Point</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.start_point || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">End Point</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.end_point || "—"}</p></div>
            <div className="col-span-2"><p className="text-[10px] sm:text-xs text-gray-500">Created At</p><p className="text-gray-600 text-sm sm:text-base">{formatDateTime(data.created_at)}</p></div>
          </div>
        );
      case "bus-stop":
        return (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div><p className="text-[10px] sm:text-xs text-gray-500">Route</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.route_name || data.route || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Stop Name</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.name || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Stop Order</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.stop_order || 0}</p></div>
            <div className="col-span-2"><p className="text-[10px] sm:text-xs text-gray-500">Created At</p><p className="text-gray-600 text-sm sm:text-base">{formatDateTime(data.created_at)}</p></div>
          </div>
        );
      case "bus-student":
        return (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div><p className="text-[10px] sm:text-xs text-gray-500">Bus</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.bus_no || data.bus || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Student</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.student_name || data.student || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Pickup Stop</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.pickup_stop_name || data.pickup_stop || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Drop Stop</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.drop_stop_name || data.drop_stop || "—"}</p></div>
            <div className="col-span-2"><p className="text-[10px] sm:text-xs text-gray-500">Created At</p><p className="text-gray-600 text-sm sm:text-base">{formatDateTime(data.created_at)}</p></div>
          </div>
        );
      case "attendance":
        return (
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div><p className="text-[10px] sm:text-xs text-gray-500">Bus Student</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.bus_student_name || data.bus_student || "—"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Date</p><p className="font-medium text-gray-800 text-sm sm:text-base">{formatDate(data.date)}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Boarded</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.boarded ? "Yes" : "No"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Dropped</p><p className="font-medium text-gray-800 text-sm sm:text-base">{data.dropped ? "Yes" : "No"}</p></div>
            <div><p className="text-[10px] sm:text-xs text-gray-500">Boarding Time</p><p className="font-medium text-gray-800 text-sm sm:text-base">{formatTime(data.boarding_time)}</p></div>
            <div className="col-span-2"><p className="text-[10px] sm:text-xs text-gray-500">Created At</p><p className="text-gray-600 text-sm sm:text-base">{formatDateTime(data.created_at)}</p></div>
          </div>
        );
      default:
        return <p>No details available</p>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[95%] sm:max-w-lg bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-xl sm:rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg flex items-center gap-2">
            {type === "bus" && <Bus className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />}
            {type === "route" && <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />}
            {type === "bus-stop" && <StopCircle className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />}
            {type === "bus-student" && <Users className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />}
            {type === "attendance" && <CalendarDays className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600" />}
            {type === "bus" ? "Bus Details" : 
             type === "route" ? "Route Details" : 
             type === "bus-stop" ? "Bus Stop Details" :
             type === "bus-student" ? "Bus Student Details" : "Attendance Details"}
          </h3>
          <button onClick={onClose} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <div className="p-4 sm:p-6">{renderContent()}</div>
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex justify-end bg-gray-50/50 rounded-b-xl sm:rounded-b-2xl">
          <Button onClick={onClose} variant="outline" size="sm" className="min-h-[36px] sm:min-h-[40px]">Close</Button>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;
