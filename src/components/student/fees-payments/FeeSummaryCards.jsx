/**
 * Fee summary cards view.
 */

import { useMemo } from "react";
import { Clock, CheckCircle, AlertCircle, FileText } from "lucide-react";
import StatCard from "./StatCard";

// ─── Fee Summary Cards

/**
 * Renders the fee summary cards component.
 */
function FeeSummaryCards({ fees }) {
  const stats = useMemo(() => {
    const total = fees?.length || 0;
    const pending = fees?.filter(f => f.status?.toLowerCase() === "pending" || f.status?.toLowerCase() === "overdue").length || 0;
    const paid = fees?.filter(f => f.status?.toLowerCase() === "paid").length || 0;
    const overdue = fees?.filter(f => f.status?.toLowerCase() === "overdue").length || 0;
    const totalAmount = fees?.reduce((sum, f) => sum + (Number(f.amount) || 0), 0) || 0;
    const paidAmount = fees?.filter(f => f.status?.toLowerCase() === "paid")
      .reduce((sum, f) => sum + (Number(f.amount) || 0), 0) || 0;
    const dueAmount = fees?.filter(f => f.status?.toLowerCase() === "pending" || f.status?.toLowerCase() === "overdue")
      .reduce((sum, f) => sum + (Number(f.amount) || 0), 0) || 0;

    return { total, pending, paid, overdue, totalAmount, paidAmount, dueAmount };
  }, [fees]);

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

  const cards = [
    {
      title: "Total Fees",
      value: stats.total,
      subValue: formatCurrency(stats.totalAmount),
      icon: FileText,
      color: "purple",
    },
    {
      title: "Paid",
      value: stats.paid,
      subValue: formatCurrency(stats.paidAmount),
      icon: CheckCircle,
      color: "emerald",
    },
    {
      title: "Pending",
      value: stats.pending,
      subValue: formatCurrency(stats.dueAmount),
      icon: Clock,
      color: "amber",
    },
    {
      title: "Overdue",
      value: stats.overdue,
      subValue: formatCurrency(stats.dueAmount),
      icon: AlertCircle,
      color: "rose",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <StatCard
            key={card.title}
            label={card.title}
            value={card.value}
            subtext={card.subValue}
            icon={Icon}
            color={card.color}
            delay={index * 0.05}
          />
        );
      })}
    </div>
  );
}

export default FeeSummaryCards;
