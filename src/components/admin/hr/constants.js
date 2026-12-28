/**
 * Definitions and helpers for constants.
 */

import { Building2, Users, Calendar, DollarSign, TrendingUp } from "lucide-react";


export const LEAVE_TYPES = {
  sick: { label: "Sick Leave", color: "bg-red-50 text-red-700 border-red-200" },
  casual: { label: "Casual Leave", color: "bg-blue-50 text-blue-700 border-blue-200" },
  annual: { label: "Annual Leave", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  maternity: { label: "Maternity Leave", color: "bg-purple-50 text-purple-700 border-purple-200" },
  paternity: { label: "Paternity Leave", color: "bg-amber-50 text-amber-700 border-amber-200" },
  unpaid: { label: "Unpaid Leave", color: "bg-gray-50 text-gray-700 border-gray-200" },
};

export const LEAVE_STATUS = {
  pending: { label: "Pending", color: "bg-amber-50 text-amber-700 border-amber-200" },
  approved: { label: "Approved", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  rejected: { label: "Rejected", color: "bg-red-50 text-red-700 border-red-200" },
  cancelled: { label: "Cancelled", color: "bg-gray-50 text-gray-700 border-gray-200" },
};

export const EMPLOYEE_STATUS = {
  active: { label: "Active", color: "bg-emerald-50 text-emerald-700 border-emerald-200" },
  inactive: { label: "Inactive", color: "bg-gray-50 text-gray-700 border-gray-200" },
  on_leave: { label: "On Leave", color: "bg-amber-50 text-amber-700 border-amber-200" },
  terminated: { label: "Terminated", color: "bg-red-50 text-red-700 border-red-200" },
};

export const TABS = [
  { id: "departments", label: "Departments", icon: Building2 },
  { id: "employees", label: "Employees", icon: Users },
  { id: "leaves", label: "Leaves", icon: Calendar },
  { id: "payroll", label: "Payroll", icon: DollarSign },
  { id: "performance", label: "Performance", icon: TrendingUp },
];
