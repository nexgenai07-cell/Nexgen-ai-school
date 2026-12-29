/**
 * Employee modal view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { employeeSchema } from "@/schemas/operations.schema";
import { X, RefreshCw, CheckCircle, User } from "lucide-react";

/**
 * Renders the employee modal component.
 */
const EmployeeModal = ({ isOpen, onClose, mode, formData, setFormData, onSave, loading, departments, users }) => {
  const { errors, validate } = useZodValidation(employeeSchema, formData, isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg flex items-center gap-2">
            <User className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0" />
            {mode === "add" ? "Add Employee" : "Edit Employee"}
          </h3>
          <button onClick={onClose} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <div className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">User <span className="text-red-500">*</span></label>
            <select
              value={formData.user || ""}
              onChange={(e) => setFormData({ ...formData, user: e.target.value })}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            >
              <option value="">Select user...</option>
              {users.map(u => <option key={u.id} value={u.id}>{u.full_name || u.name || u.username || `User ${u.id}`} ({u.email})</option>)}
            </select>
<FieldError message={errors.user} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Designation <span className="text-red-500">*</span></label>
            <input
              type="text"
              placeholder="e.g., Senior Teacher"
              value={formData.designation || ""}
              onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
<FieldError message={errors.designation} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Department <span className="text-red-500">*</span></label>
            <select
              value={formData.department || ""}
              onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            >
              <option value="">Select department...</option>
              {departments.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
            </select>
<FieldError message={errors.department} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Salary <span className="text-red-500">*</span></label>
            <input
              type="number"
              placeholder="e.g., 60000"
              value={formData.salary || ""}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
<FieldError message={errors.salary} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Join Date <span className="text-red-500">*</span></label>
            <input
              type="date"
              value={formData.join_date || ""}
              onChange={(e) => setFormData({ ...formData, join_date: e.target.value })}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
<FieldError message={errors.join_date} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Status</label>
            <select
              value={formData.status || "active"}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="on_leave">On Leave</option>
              <option value="terminated">Terminated</option>
            </select>
<FieldError message={errors.status} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Leave Balance</label>
            <input
              type="number"
              placeholder="e.g., 20"
              value={formData.leave_balance || ""}
              onChange={(e) => setFormData({ ...formData, leave_balance: e.target.value })}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
<FieldError message={errors.leave_balance} />
          </div>
        </div>
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-end gap-2 bg-gray-50/50 rounded-b-2xl">
          <button onClick={onClose} disabled={loading} className="w-full sm:w-auto px-4 py-2 sm:py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50 order-2 sm:order-1">Cancel</button>
          <button onClick={() => validate() && onSave()} disabled={loading} className="w-full sm:w-auto px-4 py-2 sm:py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2 order-1 sm:order-2">
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
            {mode === "add" ? "Add Employee" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeeModal;
