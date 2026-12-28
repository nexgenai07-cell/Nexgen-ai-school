/**
 * Payment history view.
 */

import { EmptyState } from "@/components/shared/ListState";
import { CreditCard, Calendar, CheckCircle, History, User, Hash } from "lucide-react";
import { getStudentName, getFeeTitle } from "./utils";

// ─── Payment History

/**
 * Renders the payment history component.
 */
function PaymentHistory({ payments, fees }) {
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

  /**
   * Loads fee title for payment.
   */
  const getFeeTitleForPayment = (payment) => {
    //  1. PRIORITY: Use fee_title from API (new field!)
    if (payment.fee_title && payment.fee_title !== 'null') {
      return payment.fee_title;
    }
    //  2. FALLBACK: Find fee by ID and get title
    if (payment.fee) {
      const fee = fees?.find(f => f.id === payment.fee);
      if (fee) return getFeeTitle(fee);
    }
    return "Unknown Fee";
  };

  /**
   * Loads student name for payment.
   */
  const getStudentNameForPayment = (payment) => {
    //  1. PRIORITY: Use student_name from API (new field!)
    if (payment.student_name && payment.student_name !== 'null') {
      return payment.student_name;
    }
    //  2. FALLBACK: Find fee by ID and get student name
    if (payment.fee) {
      const fee = fees?.find(f => f.id === payment.fee);
      if (fee) return getStudentName(fee);
    }
    return null;
  };

  if (!payments || payments.length === 0) {
    return (
      <EmptyState icon={History} title="No payment history" description="Your payment history will appear here" />
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <History size={18} className="text-gray-400" />
          <h3 className="text-sm font-semibold text-gray-800">Payment History</h3>
          <span className="ml-auto text-xs text-gray-400">{payments.length} payment{payments.length > 1 ? "s" : ""}</span>
        </div>
      </div>

      <div className="divide-y divide-gray-100">
        {payments.map((payment) => {
          const studentName = getStudentNameForPayment(payment);
          const feeTitle = getFeeTitleForPayment(payment);
          
          return (
            <div key={payment.id} className="p-4 hover:bg-gray-50/50 transition-colors">
              <div className="flex items-center justify-between">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-gray-800">{feeTitle}</p>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mt-0.5">
                    <span className="flex items-center gap-1">
                      <Calendar size={12} />
                      {formatDate(payment.payment_date)}
                    </span>
                    <span className="flex items-center gap-1">
                      <CreditCard size={12} />
                      {payment.payment_method || "Unknown"}
                    </span>
                    {payment.transaction_id && (
                      <span className="flex items-center gap-1">
                        <Hash size={12} />
                        {payment.transaction_id}
                      </span>
                    )}
                    {studentName && (
                      <span className="flex items-center gap-1 text-gray-400">
                        <User size={11} />
                        {studentName}
                      </span>
                    )}
                  </div>
                </div>
                <div className="text-right flex-shrink-0 ml-4">
                  <p className="text-sm font-semibold text-emerald-600">
                    {formatCurrency(payment.amount_paid)}
                  </p>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-700">
                    <CheckCircle size={10} />
                    Completed
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default PaymentHistory;
