/**
 * Details modal view.
 */

import { X, Building2, Calendar, DollarSign, User } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { LEAVE_TYPES, LEAVE_STATUS, EMPLOYEE_STATUS } from "./constants";
import { formatDate, formatDateTime, formatCurrency } from "./utils";

/**
 * Renders the details modal component.
 */
const DetailsModal = ({ isOpen, onClose, data, type, employees, departments, users }) => {
  if (!isOpen || !data) return null;

  /**
   * Loads user name.
   */
  const getUserName = (userId) => {
    if (!userId) return "—";
    const user = users?.find(u => u.id === userId);
    return user?.full_name || user?.name || user?.username || "—";
  };

  /**
   * Loads user email.
   */
  const getUserEmail = (userId) => {
    if (!userId) return "—";
    const user = users?.find(u => u.id === userId);
    return user?.email || "—";
  };

  /**
   * Loads employee name.
   */
  const getEmployeeName = (employeeId) => {
    if (!employeeId) return "—";
    const emp = employees?.find(e => e.id === employeeId);
    if (emp) {
      return getUserName(emp.user);
    }
    return "—";
  };

  /**
   * Loads department name.
   */
  const getDepartmentName = (departmentId) => {
    if (!departmentId) return "—";
    const dept = departments?.find(d => d.id === departmentId);
    return dept?.name || "—";
  };

  /**
   * Helper that handles render content.
   */
  const renderContent = () => {
    switch (type) {
      case "employee":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><p className="text-xs text-gray-500">Name</p><p className="font-medium text-gray-800 mt-1 break-words">{getUserName(data.user)}</p></div>
            <div><p className="text-xs text-gray-500">Email</p><p className="font-medium text-gray-800 mt-1 break-words">{getUserEmail(data.user)}</p></div>
            <div><p className="text-xs text-gray-500">Designation</p><p className="font-medium text-gray-800 mt-1 break-words">{data.designation || "—"}</p></div>
            <div><p className="text-xs text-gray-500">Department</p><p className="font-medium text-gray-800 mt-1 break-words">{getDepartmentName(data.department)}</p></div>
            <div><p className="text-xs text-gray-500">Salary</p><p className="font-medium text-gray-800 mt-1 break-words">{formatCurrency(data.salary)}</p></div>
            <div><p className="text-xs text-gray-500">Join Date</p><p className="font-medium text-gray-800 mt-1 break-words">{formatDate(data.join_date)}</p></div>
            <div><p className="text-xs text-gray-500">Status</p><Badge className={`${EMPLOYEE_STATUS[data.status]?.color || "bg-gray-50 text-gray-700 border-gray-200"} mt-1`}>{EMPLOYEE_STATUS[data.status]?.label || data.status}</Badge></div>
            <div><p className="text-xs text-gray-500">Leave Balance</p><p className="font-medium text-gray-800 mt-1 break-words">{data.leave_balance || 0}</p></div>
          </div>
        );
      case "leave":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><p className="text-xs text-gray-500">Employee</p><p className="font-medium text-gray-800 mt-1 break-words">{getEmployeeName(data.employee)}</p></div>
            <div><p className="text-xs text-gray-500">Leave Type</p><Badge className={`${LEAVE_TYPES[data.leave_type]?.color || "bg-gray-50 text-gray-700 border-gray-200"} mt-1`}>{LEAVE_TYPES[data.leave_type]?.label || data.leave_type}</Badge></div>
            <div><p className="text-xs text-gray-500">Start Date</p><p className="font-medium text-gray-800 mt-1 break-words">{formatDate(data.start_date)}</p></div>
            <div><p className="text-xs text-gray-500">End Date</p><p className="font-medium text-gray-800 mt-1 break-words">{formatDate(data.end_date)}</p></div>
            <div><p className="text-xs text-gray-500">Status</p><Badge className={`${LEAVE_STATUS[data.status]?.color || "bg-gray-50 text-gray-700 border-gray-200"} mt-1`}>{LEAVE_STATUS[data.status]?.label || data.status}</Badge></div>
            <div className="col-span-1 sm:col-span-2"><p className="text-xs text-gray-500">Reason</p><p className="text-gray-600 mt-1 break-words">{data.reason || "—"}</p></div>
          </div>
        );
      case "payroll":
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div><p className="text-xs text-gray-500">Employee</p><p className="font-medium text-gray-800 mt-1 break-words">{getEmployeeName(data.employee)}</p></div>
            <div><p className="text-xs text-gray-500">Month</p><p className="font-medium text-gray-800 mt-1 break-words">{data.month || "—"}</p></div>
            <div><p className="text-xs text-gray-500">Basic Salary</p><p className="font-medium text-gray-800 mt-1 break-words">{formatCurrency(data.basic_salary)}</p></div>
            <div><p className="text-xs text-gray-500">Allowances</p><p className="font-medium text-gray-800 mt-1 break-words">{formatCurrency(data.allowances || 0)}</p></div>
            <div><p className="text-xs text-gray-500">Deductions</p><p className="font-medium text-gray-800 mt-1 break-words">{formatCurrency(data.deductions || 0)}</p></div>
            <div><p className="text-xs text-gray-500">Net Pay</p><p className="font-medium text-green-600 mt-1 break-words">{formatCurrency((data.basic_salary || 0) + (data.allowances || 0) - (data.deductions || 0))}</p></div>
            <div><p className="text-xs text-gray-500">Paid Date</p><p className="font-medium text-gray-800 mt-1 break-words">{formatDate(data.paid_date)}</p></div>
          </div>
        );
      case "department":
        return (
          <div className="space-y-4">
            <div><p className="text-xs text-gray-500">Name</p><p className="font-medium text-gray-800 mt-1 break-words">{data.name || "—"}</p></div>
            <div><p className="text-xs text-gray-500">Description</p><p className="text-gray-600 mt-1 break-words">{data.description || "—"}</p></div>
            <div><p className="text-xs text-gray-500">Created At</p><p className="text-gray-600 mt-1 break-words">{formatDateTime(data.created_at)}</p></div>
          </div>
        );
      default:
        return <p>No details available</p>;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg flex items-center gap-2">
            {type === "department" && <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0" />}
            {type === "employee" && <User className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0" />}
            {type === "leave" && <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0" />}
            {type === "payroll" && <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0" />}
            {type === "department" ? "Department Details" : 
             type === "employee" ? "Employee Details" : 
             type === "leave" ? "Leave Details" : "Payroll Details"}
          </h3>
          <button onClick={onClose} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <div className="p-4 sm:p-6">{renderContent()}</div>
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex justify-end bg-gray-50/50 rounded-b-2xl">
          <button onClick={onClose} className="w-full sm:w-auto px-4 py-2 sm:py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">Close</button>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;
