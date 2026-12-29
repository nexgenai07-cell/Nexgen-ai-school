/**
 * Constants view.
 */

import { CreditCard, Wallet, Banknote, Receipt, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";

export const PAYMENT_METHOD_ICONS = {
  cash: <Banknote className="w-4 h-4" />,
  card: <CreditCard className="w-4 h-4" />,
  online: <Wallet className="w-4 h-4" />,
  bank: <Wallet className="w-4 h-4" />,
  cheque: <Receipt className="w-4 h-4" />,
};

export const PAYMENT_METHOD_LABELS = {
  cash: "Cash", 
  card: "Card", 
  online: "Online", 
  bank: "Bank Transfer", 
  cheque: "Cheque"
};

export const STATUS_STYLES = {
  completed: "bg-green-100 text-green-700 border-green-200",
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  failed: "bg-red-100 text-red-700 border-red-200",
  refunded: "bg-gray-100 text-gray-700 border-gray-200",
};

export const STATUS_ICONS = {
  completed: <CheckCircle className="w-3.5 h-3.5" />,
  pending: <Clock className="w-3.5 h-3.5" />,
  failed: <XCircle className="w-3.5 h-3.5" />,
  refunded: <AlertCircle className="w-3.5 h-3.5" />,
};

export const STATUS_LABELS = {
  completed: "Completed", 
  pending: "Pending", 
  failed: "Failed", 
  refunded: "Refunded"
};
