/**
 * Payroll detail modal view.
 */

import { motion } from "framer-motion";
import { Wallet, Download, X, Printer, Users } from "lucide-react";
import { formatDate, formatDateTime, formatCurrency, getMonthName, getStatusBadge } from "./utils";

// ─── Payroll Detail Modal

/**
 * Renders the payroll detail modal component.
 */
const PayrollDetailModal = ({ isOpen, payroll, onClose, onDownload }) => {
  if (!isOpen || !payroll) return null;

  const totalEarnings = (payroll.basic_salary || 0) + (payroll.allowances || 0);
  const totalDeductions = payroll.deductions || 0;
  const netPay = payroll.net_salary || 0;
  
  const employeeName = payroll.employee_name || payroll.employee?.name || 'You';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-lg bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Wallet className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Payroll Details</p>
                <h3 className="text-base sm:text-lg font-bold">{getMonthName(payroll.month)}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {getStatusBadge(payroll.status || 'paid')}
          </div>

          {employeeName && (
            <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-3">
              <Users className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Employee</p>
                <p className="text-sm font-medium text-gray-800">{employeeName}</p>
              </div>
            </div>
          )}

          <div className="bg-gray-50 rounded-xl p-4 text-center">
            <p className="text-xs text-gray-500">Net Pay</p>
            <p className="text-2xl sm:text-3xl font-bold text-gray-900">{formatCurrency(netPay)}</p>
            {payroll.paid_date && (
              <p className="text-xs text-gray-400 mt-1">Paid on {formatDate(payroll.paid_date)}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-emerald-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">Earnings</p>
              <p className="text-sm font-semibold text-emerald-700 mt-1">{formatCurrency(totalEarnings)}</p>
            </div>
            <div className="bg-red-50 rounded-xl p-3">
              <p className="text-xs text-gray-500">Deductions</p>
              <p className="text-sm font-semibold text-red-700 mt-1">{formatCurrency(totalDeductions)}</p>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Earnings Breakdown</p>
            <div className="bg-gray-50 rounded-xl p-3 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Basic Salary</span>
                <span className="font-medium">{formatCurrency(payroll.basic_salary || 0)}</span>
              </div>
              {payroll.allowances > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Allowances</span>
                  <span className="font-medium">{formatCurrency(payroll.allowances)}</span>
                </div>
              )}
              {payroll.bonus > 0 && (
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Bonus</span>
                  <span className="font-medium">{formatCurrency(payroll.bonus)}</span>
                </div>
              )}
            </div>
          </div>

          {payroll.deductions > 0 && (
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Deductions</p>
              <div className="bg-gray-50 rounded-xl p-3 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Total Deductions</span>
                  <span className="font-medium">{formatCurrency(payroll.deductions || 0)}</span>
                </div>
                {payroll.tax > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Tax</span>
                    <span className="font-medium">{formatCurrency(payroll.tax)}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="text-xs text-gray-400">
            {payroll.created_at && <p>Created: {formatDateTime(payroll.created_at)}</p>}
            {payroll.updated_at && <p>Updated: {formatDateTime(payroll.updated_at)}</p>}
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap gap-2 sm:gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto order-last sm:order-first"
          >
            Close
          </button>
          <button
            onClick={() => onDownload(payroll)}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Download className="w-4 h-4" />
            Download Payslip
          </button>
          <button
            onClick={() => onDownload(payroll, true)}
            className="px-4 py-2 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default PayrollDetailModal;
