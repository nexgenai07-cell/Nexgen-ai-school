// src/modules/student/pages/FeesPayments.jsx

/**
 * ============================================
 * STUDENT FEES & PAYMENTS - COMPLETE
 * ============================================
 * 
 * Features:
 * - View all fee records
 * - View payment history
 * - View fee history (changes)
 * - Pay fees via Stripe
 * - Search and filter fees
 * - Sort fees by various fields
 * - Detailed fee view
 * - Real-time stats
 * - Premium UI/UX
 * 
 * API Endpoints:
 * - GET /api/finance/fees/ - List fees
 * - GET /api/finance/payments/ - List payments
 * - GET /api/finance/fee-history/ - List fee history
 * - POST /api/finance/payments/ - Create payment
 * 
 * USAGE OF NEW API FIELDS:
 * - student_name from fees (read-only)
 * - fee_structure_title from fees (read-only)
 * - student_name from payments (read-only)
 * - fee_title from payments (read-only)
 * - student_name from fee-history (read-only)
 * - changed_by_name from fee-history (read-only)
 * 
 * IMPORTANT: These fields are READ-ONLY - only appear in responses.
 * Do NOT send them in POST/PATCH request bodies.
 * ============================================
 */

import { LoadingState } from "@/components/shared/ListState";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion, AnimatePresence } from "framer-motion";
import { AlertCircle, RefreshCw, Shield } from "lucide-react";

import PageHeader from "@/components/layouts/PageHeader";
import StripePaymentModal from "@/components/payments/StripePaymentModal";

import {
  fetchFees,
  fetchPayments,
  fetchFeeHistory,
  createPaymentIntent,
} from "@/store/student/studentThunks";
import {
  selectStudentFees,
  selectStudentPayments,
  selectStudentFeeHistory,
  selectStudentLoading,
  selectStudentSubmitting,
  selectStudentSelectedFee,
  selectFeeDue,
} from "@/store/student/studentSlice";
import { setSelectedFee, clearSelectedFee } from "@/store/student/studentSlice";
import Toast from "@/components/student/fees-payments/Toast";
import FeeSummaryCards from "@/components/student/fees-payments/FeeSummaryCards";
import FeeScheduleTable from "@/components/student/fees-payments/FeeScheduleTable";
import PaymentPanel from "@/components/student/fees-payments/PaymentPanel";
import PaymentHistory from "@/components/student/fees-payments/PaymentHistory";
import FeeHistoryLog from "@/components/student/fees-payments/FeeHistoryLog";
import FeeDetailsModal from "@/components/student/fees-payments/FeeDetailsModal";


// ─── Main Component ────────────────────────────────────────────────────

function FeesPayments() {
  const dispatch = useDispatch();
  const fees = useSelector(selectStudentFees);
  const payments = useSelector(selectStudentPayments);
  const feeHistory = useSelector(selectStudentFeeHistory);
  const selectedFee = useSelector(selectStudentSelectedFee);
  const loading = useSelector(selectStudentLoading);
  const submitting = useSelector(selectStudentSubmitting);
  const feeDue = useSelector(selectFeeDue);

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [clientSecret, setClientSecret] = useState("");
  const [showStripe, setShowStripe] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    loadData();
  }, [dispatch]);

  const loadData = async () => {
    try {
      await Promise.all([
        dispatch(fetchFees()).unwrap(),
        dispatch(fetchPayments()).unwrap(),
        dispatch(fetchFeeHistory()).unwrap(),
      ]);
    } catch (err) {
      console.error("Error loading fees data:", err);
      setToast({ message: "Failed to load fees data", type: "error" });
    }
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadData();
    setIsRefreshing(false);
    setToast({ message: "Fees refreshed", type: "info" });
  };

  const handleViewFee = (fee) => {
    dispatch(setSelectedFee(fee));
    setDetailsOpen(true);
  };

  const handleSelectFee = (fee) => {
    dispatch(setSelectedFee(fee));
  };

  const handlePayment = async () => {
    if (!selectedFee) return;
    
    try {
      const response = await dispatch(
        createPaymentIntent({ fee_id: selectedFee.id })
      ).unwrap();

      if (!response.client_secret) {
        throw new Error("No client_secret returned from backend.");
      }

      setClientSecret(response.client_secret);
      setShowStripe(true);
    } catch (error) {
      console.error(error);
      setToast({ 
        message: error?.message || "Unable to initialize payment.", 
        type: "error" 
      });
    }
  };

  const handlePaymentSuccess = () => {
    setShowStripe(false);
    setClientSecret("");
    loadData();
    dispatch(clearSelectedFee());
    setToast({ message: "Payment Successful! 🎉", type: "success" });
  };

  if (loading && !fees?.length) {
    return (
      <LoadingState label="Loading fees..." />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <AnimatePresence>
          {toast && <Toast {...toast} onClose={() => setToast(null)} />}
        </AnimatePresence>

        {/* ─── Page Header ────────────────────────────────────────────── */}
        <PageHeader
          title="Fees & Payments"
          subtitle="View your fee schedule, payment history and securely pay outstanding fees"
          breadcrumbs={["Student", "Fees & Payments"]}
          bgColor="bg-purple-50"
          actions={
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-purple-700 bg-white/80 rounded-lg hover:bg-white transition-all disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </button>
          }
        />

        <div className="mt-6" />

        {/* ─── Fee Due Alert ──────────────────────────────────────────── */}
        {feeDue > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-4 border border-amber-200 mb-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="h-5 w-5 text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-800">You have pending fees</p>
                  <p className="text-xs text-gray-500">
                    Total due: <span className="font-semibold text-amber-700">
                      ${feeDue.toFixed(0)}
                    </span> — Please pay before the due date.
                  </p>
                </div>
              </div>
              <button
                onClick={() => {
                  const firstPending = fees?.find(f => f.status?.toLowerCase() === "pending");
                  if (firstPending) {
                    dispatch(setSelectedFee(firstPending));
                    document.querySelector('.payment-panel-section')?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-4 py-2 text-sm font-medium text-white bg-amber-600 rounded-lg hover:bg-amber-700 transition-all"
              >
                Pay Now
              </button>
            </div>
          </motion.div>
        )}

        {/* ─── Summary Cards ──────────────────────────────────────────── */}
        <FeeSummaryCards fees={fees} />

        {/* ─── Table & Payment Panel ────────────────────────────────── */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4 mt-6">
          <div className="xl:col-span-2 min-w-0">
            <FeeScheduleTable fees={fees} onView={handleViewFee} onPay={handleSelectFee} />
          </div>
          <div className="min-w-0 payment-panel-section">
            <PaymentPanel selectedFee={selectedFee} loading={submitting} onPay={handlePayment} />
          </div>
        </div>

        {/* ─── Payment History ────────────────────────────────────────── */}
        <div className="mt-6">
          <PaymentHistory payments={payments} fees={fees} />
        </div>

        {/* ─── Fee History ────────────────────────────────────────────── */}
        <div className="mt-6">
          <FeeHistoryLog history={feeHistory} fees={fees} />
        </div>

        {/* ─── Footer ────────────────────────────────────────────────── */}
        <div className="mt-8 pt-4 border-t border-gray-200 text-center text-xs text-gray-400">
          <p>© 2024 Smart School Management System • Finance Module</p>
          <p className="mt-1 flex items-center justify-center gap-2">
            <Shield size={12} className="text-gray-300" />
            Secure payments powered by Stripe
          </p>
        </div>

        {/* ─── Fee Details Modal ──────────────────────────────────────── */}
        <AnimatePresence>
          {detailsOpen && (
            <FeeDetailsModal
              open={detailsOpen}
              fee={selectedFee}
              onClose={() => {
                setDetailsOpen(false);
                dispatch(clearSelectedFee());
              }}
            />
          )}
        </AnimatePresence>
      </div>

      {/* ─── Stripe Payment Modal ────────────────────────────────────── */}
      <StripePaymentModal
        open={showStripe}
        clientSecret={clientSecret}
        onClose={() => {
          setShowStripe(false);
          setClientSecret("");
        }}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}

export default FeesPayments;