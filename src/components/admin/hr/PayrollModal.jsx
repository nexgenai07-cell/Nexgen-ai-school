/**
 * Payroll modal view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { payrollSchema } from "@/schemas/operations.schema";
import { X, RefreshCw, CheckCircle, DollarSign } from "lucide-react";

/**
 * Renders the payroll modal component.
 */
const PayrollModal = ({ isOpen, onClose, mode, formData, setFormData, onSave, loading, employees }) => {
  const { errors, validate } = useZodValidation(payrollSchema, formData, isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg flex items-center gap-2">
            <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 shrink-0" />
            {mode === "add" ? "Create Payroll" : "Edit Payroll"}
          </h3>
          <button onClick={onClose} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
        <div className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Employee <span className="text-red-500">*</span></label>
            <select
              value={formData.employee || ""}
              onChange={(e) => setFormData({ ...formData, employee: e.target.value })}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            >
              <option value="">Select employee...</option>
              {employees.map(e => {
                const userName = e.user_name || e.name || `Employee ${e.id}`;
                return <option key={e.id} value={e.id}>{userName}</option>;
              })}
            </select>
<FieldError message={errors.employee} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Month <span className="text-red-500">*</span></label>
            <input
              type="month"
              value={formData.month || ""}
              onChange={(e) => setFormData({ ...formData, month: e.target.value })}
              className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
            />
<FieldError message={errors.month} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Basic Salary <span className="text-red-500">*</span></label>
              <input
                type="number"
                placeholder="e.g., 60000"
                value={formData.basic_salary || ""}
                onChange={(e) => setFormData({ ...formData, basic_salary: e.target.value })}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
              />
<FieldError message={errors.basic_salary} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Allowances</label>
              <input
                type="number"
                placeholder="e.g., 5000"
                value={formData.allowances || ""}
                onChange={(e) => setFormData({ ...formData, allowances: e.target.value })}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
              />
<FieldError message={errors.allowances} />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Deductions</label>
              <input
                type="number"
                placeholder="e.g., 1000"
                value={formData.deductions || ""}
                onChange={(e) => setFormData({ ...formData, deductions: e.target.value })}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
              />
<FieldError message={errors.deductions} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">Paid Date</label>
              <input
                type="date"
                value={formData.paid_date || ""}
                onChange={(e) => setFormData({ ...formData, paid_date: e.target.value })}
                className="w-full px-3 sm:px-4 py-2 sm:py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-sm"
              />
<FieldError message={errors.paid_date} />
            </div>
          </div>
        </div>
        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-end gap-2 bg-gray-50/50 rounded-b-2xl">
          <button onClick={onClose} disabled={loading} className="w-full sm:w-auto px-4 py-2 sm:py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all disabled:opacity-50 order-2 sm:order-1">Cancel</button>
          <button onClick={() => validate() && onSave()} disabled={loading} className="w-full sm:w-auto px-4 py-2 sm:py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:from-blue-700 hover:to-blue-800 shadow-md shadow-blue-600/25 transition-all disabled:opacity-50 flex items-center justify-center gap-2 order-1 sm:order-2">
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
            {mode === "add" ? "Create Payroll" : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PayrollModal;
