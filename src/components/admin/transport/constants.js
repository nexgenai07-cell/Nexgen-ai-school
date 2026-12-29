/**
 * Definitions and helpers for constants.
 */

import { Bus, MapPin, Users, StopCircle, CalendarDays } from "lucide-react";


export const BUS_STATUS = {
  active: { label: "Active", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  maintenance: { label: "Maintenance", color: "bg-amber-50 text-amber-700 border-amber-200" },
  inactive: { label: "Inactive", color: "bg-gray-50 text-gray-700 border-gray-200" },
};

export const TABS = [
  { id: "buses", label: "Buses", icon: Bus },
  { id: "routes", label: "Routes", icon: MapPin },
  { id: "bus-stops", label: "Bus Stops", icon: StopCircle },
  { id: "bus-students", label: "Bus Students", icon: Users },
  { id: "attendance", label: "Attendance", icon: CalendarDays },
];
