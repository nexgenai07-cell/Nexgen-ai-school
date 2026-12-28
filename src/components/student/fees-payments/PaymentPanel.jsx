/**
 * Payment panel view.
 */

import { CreditCard, CheckCircle, AlertCircle, Receipt, User } from "lucide-react";
import { getStudentName, getFeeTitle } from "./utils";

// ─── Payment Panel

/**
 * Renders the payment panel component.
 */
function PaymentPanel({ selectedFee, loading, onPay }) {
  /**
   * Helper that handles format currency.
   */
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount || 0);
  };

  /**
   * Helper that handles format date.
   */
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return "N/A";
    }
  };

  if (!selectedFee) {
    return (
      <div className="bg-white rounded-xl border border-gray-100 p-6 text-center h-full flex flex-col items-center justify-center min-h-[200px]">
        <div className="h-14 w-14 rounded-full bg-gray-50 flex items-center justify-center border border-gray-200">
          <CreditCard size={28} className="text-gray-300" />
        </div>
        <p className="text-sm text-gray-500 mt-3">Select a fee to pay</p>
        <p className="text-xs text-gray-400 mt-0.5">Click "Pay Now" on any pending fee</p>
      </div>
    );
  }

  const feeTitle = getFeeTitle(selectedFee);
  const studentName = getStudentName(selectedFee);
  const isPending = selectedFee.status?.toLowerCase() === "pending";
  const isOverdue = selectedFee.status?.toLowerCase() === "overdue";
  const isPaid = selectedFee.status?.toLowerCase() === "paid";
  const canPay = isPending || isOverdue;

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden sticky top-4">
      <div className="p-5 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-indigo-50/50">
        <div className="flex items-center gap-2">
          <Receipt size={18} className="text-purple-600" />
          <h3 className="text-sm font-semibold text-gray-800">Payment Summary</h3>
        </div>
        {studentName && (
          <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
            <User size={11} />
            {studentName}
          </p>
        )}
      </div>

      <div className="p-5 space-y-4">
        <div>
          <p className="text-xs text-gray-500">Fee Title</p>
          <p className="text-sm font-medium text-gray-800 mt-0.5">{feeTitle}</p>
        </div>

        <div>
          <p className="text-xs text-gray-500">Amount Due</p>
          <p className="text-2xl font-bold text-gray-900">{formatCurrency(selectedFee.amount)}</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 rounded-lg p-3 text-center">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Due Date</p>
            <p className="text-sm font-medium text-gray-800 mt-0.5">{formatDate(selectedFee.due_date)}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3 text-center">
            <p className="text-[10px] text-gray-500 uppercase tracking-wider">Status</p>
            <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium mt-0.5 ${
              isPending ? "bg-amber-100 text-amber-700" :
              isOverdue ? "bg-rose-100 text-rose-700" :
              isPaid ? "bg-emerald-100 text-emerald-700" :
              "bg-gray-100 text-gray-700"
            }`}>
              {selectedFee.status?.charAt(0).toUpperCase() + selectedFee.status?.slice(1)}
            </span>
          </div>
        </div>

        {selectedFee.fee_structure?.description && (
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">Description</p>
            <p className="text-sm text-gray-600 mt-0.5">{selectedFee.fee_structure.description}</p>
          </div>
        )}

        {selectedFee.fee_structure?.frequency && (
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-500">Frequency</p>
            <p className="text-sm font-medium text-gray-800 mt-0.5 capitalize">{selectedFee.fee_structure.frequency}</p>
          </div>
        )}

        <button
          onClick={onPay}
          disabled={!canPay || loading}
          className={`w-full py-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-2 ${
            canPay && !loading
              ? "bg-purple-600 text-white hover:bg-purple-700 shadow-sm hover:shadow-md"
              : "bg-gray-100 text-gray-400 cursor-not-allowed"
          }`}
        >
          {loading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
              Processing...
            </>
          ) : canPay ? (
            <>
              <CreditCard size={16} />
              Pay Now
            </>
          ) : isPaid ? (
            <>
              <CheckCircle size={16} className="text-emerald-600" />
              Already Paid
            </>
          ) : (
            "Not Available"
          )}
        </button>

        {isPaid && (
          <div className="flex items-center gap-2 text-emerald-600 text-xs justify-center bg-emerald-50 rounded-lg p-2">
            <CheckCircle size={14} />
            This fee has been paid successfully
          </div>
        )}

        {isOverdue && (
          <div className="flex items-center gap-2 text-rose-600 text-xs justify-center bg-rose-50 rounded-lg p-2">
            <AlertCircle size={14} />
            This fee is overdue. Please pay immediately.
          </div>
        )}
      </div>
    </div>
  );
}

export default PaymentPanel;
