/**
 * Fee schedule table view.
 */

import { EmptyState } from "@/components/shared/ListState";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, CheckCircle, XCircle, AlertCircle, Eye, Search, Filter, ChevronDown, ChevronUp, FileText, User, X } from "lucide-react";
import { getStudentName, getFeeTitle } from "./utils";

// ─── Fee Schedule Table

/**
 * Renders the fee schedule table component.
 */
function FeeScheduleTable({ fees, onView, onPay }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("due_date");
  const [sortOrder, setSortOrder] = useState("asc");
  const [showFilters, setShowFilters] = useState(false);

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
   * Loads status config.
   */
  const getStatusConfig = (status) => {
    const map = {
      paid: { color: "bg-emerald-100 text-emerald-700 border-emerald-200", icon: CheckCircle, label: "Paid" },
      pending: { color: "bg-amber-100 text-amber-700 border-amber-200", icon: Clock, label: "Pending" },
      overdue: { color: "bg-rose-100 text-rose-700 border-rose-200", icon: AlertCircle, label: "Overdue" },
      cancelled: { color: "bg-gray-100 text-gray-700 border-gray-200", icon: XCircle, label: "Cancelled" },
    };
    return map[status?.toLowerCase()] || map.pending;
  };

  const filteredFees = useMemo(() => {
    if (!fees) return [];
    
    let filtered = fees.filter((fee) => {
      const matchesStatus = filterStatus === "all" || fee.status?.toLowerCase() === filterStatus;
      const feeTitle = getFeeTitle(fee);
      const studentName = getStudentName(fee);
      const matchesSearch = searchTerm === "" || 
        feeTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (studentName && studentName.toLowerCase().includes(searchTerm.toLowerCase()));
      return matchesStatus && matchesSearch;
    });

    filtered.sort((a, b) => {
      let comparison = 0;
      switch (sortBy) {
        case "due_date":
          comparison = new Date(a.due_date) - new Date(b.due_date);
          break;
        case "amount":
          comparison = (Number(a.amount) || 0) - (Number(b.amount) || 0);
          break;
        case "status":
          comparison = (a.status || "").localeCompare(b.status || "");
          break;
        default:
          comparison = 0;
      }
      return sortOrder === "asc" ? comparison : -comparison;
    });

    return filtered;
  }, [fees, filterStatus, searchTerm, sortBy, sortOrder]);

  const statusOptions = ["all", "paid", "pending", "overdue", "cancelled"];

  if (!fees || fees.length === 0) {
    return (
      <EmptyState icon={FileText} title="No fees found" description="You don't have any fee records at the moment." />
    );
  }

  return (
    <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
      <div className="p-4 border-b border-gray-100">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search fees by title or student..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
              showFilters || filterStatus !== "all"
                ? "bg-purple-50 text-purple-700"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <Filter size={16} />
            Filters
            {filterStatus !== "all" && (
              <span className="h-5 w-5 rounded-full bg-purple-600 text-white text-xs flex items-center justify-center">
                1
              </span>
            )}
            <ChevronDown size={16} className={`transition-transform ${showFilters ? "rotate-180" : ""}`} />
          </button>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pt-4 mt-4 border-t border-gray-100 grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Status</label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {statusOptions.map((status) => (
                      <button
                        key={status}
                        onClick={() => { setFilterStatus(status); setShowFilters(false); }}
                        className={`px-3 py-1.5 text-xs rounded-lg capitalize transition-all ${
                          filterStatus === status
                            ? "bg-purple-50 text-purple-700 font-medium border border-purple-200"
                            : "bg-gray-50 text-gray-600 hover:bg-gray-100"
                        }`}
                      >
                        {status === "all" ? "All" : status}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-500 uppercase tracking-wider">Sort By</label>
                  <div className="mt-2 flex items-center gap-2">
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value)}
                      className="flex-1 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="due_date">Due Date</option>
                      <option value="amount">Amount</option>
                      <option value="status">Status</option>
                    </select>
                    <button
                      onClick={() => setSortOrder(sortOrder === "asc" ? "desc" : "asc")}
                      className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-all"
                    >
                      {sortOrder === "asc" ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </button>
                  </div>
                </div>
                <div className="flex items-end">
                  <button
                    onClick={() => {
                      setFilterStatus("all");
                      setSearchTerm("");
                      setSortBy("due_date");
                      setSortOrder("asc");
                      setShowFilters(false);
                    }}
                    className="w-full px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-all"
                  >
                    Clear All
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/80">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fee</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">Due Date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amount</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">Status</th>
              <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {filteredFees.map((fee) => {
              const statusConfig = getStatusConfig(fee.status);
              const StatusIcon = statusConfig.icon;
              const isOverdue = fee.status?.toLowerCase() === "overdue";
              const isPending = fee.status?.toLowerCase() === "pending";
              const feeTitle = getFeeTitle(fee);
              const studentName = getStudentName(fee);

              return (
                <motion.tr
                  key={fee.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className={`hover:bg-gray-50/50 transition-colors ${isOverdue ? "bg-rose-50/30" : ""}`}
                >
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-gray-800">
                        {feeTitle}
                      </p>
                      {studentName && (
                        <p className="text-xs text-gray-400 flex items-center gap-1">
                          <User size={11} />
                          {studentName}
                        </p>
                      )}
                      {fee.fee_structure?.description && (
                        <p className="text-xs text-gray-400 truncate max-w-[150px]">
                          {fee.fee_structure.description}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden sm:table-cell">
                    <div className="flex items-center gap-1.5">
                      <Calendar size={13} className="text-gray-400" />
                      <span className="text-sm text-gray-600">{formatDate(fee.due_date)}</span>
                      {isOverdue && (
                        <span className="text-xs text-rose-600 font-medium ml-1">(Overdue)</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-sm font-semibold text-gray-800">
                      {formatCurrency(fee.amount)}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium border ${statusConfig.color}`}>
                      <StatusIcon size={12} />
                      {statusConfig.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => onView(fee)}
                        className="p-1.5 rounded-lg hover:bg-gray-100 transition-all"
                        title="View Details"
                      >
                        <Eye size={16} className="text-gray-400 hover:text-gray-600 transition-colors" />
                      </button>
                      {isPending && (
                        <button
                          onClick={() => onPay(fee)}
                          className="px-3 py-1.5 text-xs font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition-all"
                        >
                          Pay Now
                        </button>
                      )}
                    </div>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="px-4 py-3 border-t border-gray-100 bg-gray-50/50 flex justify-between items-center">
        <p className="text-xs text-gray-500">
          Showing {filteredFees.length} of {fees.length} fee{fees.length > 1 ? "s" : ""}
        </p>
        <p className="text-xs text-gray-400">
          Total: {formatCurrency(fees.reduce((sum, f) => sum + (Number(f.amount) || 0), 0))}
        </p>
      </div>
    </div>
  );
}

export default FeeScheduleTable;
