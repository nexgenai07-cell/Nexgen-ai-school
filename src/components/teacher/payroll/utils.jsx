/**
 * Utils view.
 */

import { Clock, CheckCircle, AlertCircle } from "lucide-react";

// ─── Helper Functions

/**
 * Helper that handles extract array.
 */
export const extractArray = (payload) => {
  if (!payload) return [];
  if (Array.isArray(payload)) return payload;
  if (payload.results && Array.isArray(payload.results)) return payload.results;
  if (payload.data && Array.isArray(payload.data)) return payload.data;
  return [];
};

/**
 * Helper that handles format date.
 */
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  try {
    return new Date(dateString).toLocaleDateString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "—";
  }
};

/**
 * Helper that handles format date time.
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return "—";
  try {
    return new Date(dateString).toLocaleString("en-PK", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
};

/**
 * Helper that handles format currency.
 */
export const formatCurrency = (amount) => {
  if (!amount && amount !== 0) return "Rs. 0";
  
  const numAmount = typeof amount === 'string' ? parseFloat(amount) : amount;
  
  if (isNaN(numAmount) || numAmount === 0) return "Rs. 0";
  
  return new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(numAmount);
};

/**
 * Loads month name.
 */
export const getMonthName = (monthString) => {
  if (!monthString) return "—";
  const [year, month] = monthString.split('-');
  const date = new Date(parseInt(year), parseInt(month) - 1);
  return date.toLocaleDateString('en-PK', { month: 'long', year: 'numeric' });
};

/**
 * Loads status badge.
 */
export const getStatusBadge = (status) => {
  const statusMap = {
    paid: {
      icon: <CheckCircle className="w-3 h-3" />,
      className: "bg-emerald-100 text-emerald-700 border-emerald-200",
      label: "Paid",
    },
    pending: {
      icon: <Clock className="w-3 h-3" />,
      className: "bg-amber-100 text-amber-700 border-amber-200",
      label: "Pending",
    },
    failed: {
      icon: <AlertCircle className="w-3 h-3" />,
      className: "bg-red-100 text-red-700 border-red-200",
      label: "Failed",
    },
  };

  const config = statusMap[status] || statusMap.paid;
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.className}`}>
      {config.icon}
      {config.label}
    </span>
  );
};

/**
 * Loads initials.
 */
export const getInitials = (name) => {
  if (!name || name === "Unknown") return "U";
  const parts = name.split(" ");
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
};

/**
 * Loads random color.
 */
export const getRandomColor = (id) => {
  const colors = [
    "bg-blue-100 text-blue-700",
    "bg-emerald-100 text-emerald-700",
    "bg-purple-100 text-purple-700",
    "bg-amber-100 text-amber-700",
    "bg-rose-100 text-rose-700",
    "bg-indigo-100 text-indigo-700",
    "bg-teal-100 text-teal-700",
    "bg-pink-100 text-pink-700",
  ];
  return colors[(id || 0) % colors.length] || colors[0];
};

// ─── Animation Variants

export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
    },
  },
};

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 100,
    },
  },
};

// ─── Payslip Generator

/**
 * Generates payslip html.
 */
export const generatePayslipHTML = (payroll, employeeName, schoolName = "Smart School") => {
  const totalEarnings = (payroll.basic_salary || 0) + (payroll.allowances || 0);
  const totalDeductions = payroll.deductions || 0;
  const netPay = payroll.net_salary || 0;
  const monthName = getMonthName(payroll.month);
  const paidDate = formatDate(payroll.paid_date);

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Payslip - ${monthName}</title>
      <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: #f0f2f5;
          padding: 40px 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 100vh;
        }
        .payslip {
          max-width: 800px;
          width: 100%;
          background: white;
          border-radius: 16px;
          box-shadow: 0 20px 60px rgba(0,0,0,0.15);
          overflow: hidden;
        }
        .header {
          background: linear-gradient(135deg, #059669, #0d9488);
          padding: 30px 40px;
          color: white;
        }
        .header h1 {
          font-size: 28px;
          font-weight: 700;
          letter-spacing: 1px;
        }
        .header .subtitle {
          font-size: 14px;
          opacity: 0.85;
          margin-top: 4px;
        }
        .header .meta {
          display: flex;
          justify-content: space-between;
          margin-top: 12px;
          font-size: 13px;
          opacity: 0.9;
          border-top: 1px solid rgba(255,255,255,0.2);
          padding-top: 12px;
        }
        .content { padding: 30px 40px; }
        .employee-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          background: #f8fafc;
          padding: 16px 20px;
          border-radius: 10px;
          margin-bottom: 24px;
        }
        .employee-info .label {
          font-size: 11px;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .employee-info .value {
          font-size: 15px;
          font-weight: 600;
          color: #1e293b;
        }
        .summary-grid {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 16px;
          margin-bottom: 24px;
        }
        .summary-item {
          background: #f8fafc;
          padding: 16px;
          border-radius: 10px;
          text-align: center;
        }
        .summary-item .amount {
          font-size: 22px;
          font-weight: 700;
          color: #0f172a;
          margin-top: 4px;
        }
        .summary-item .amount.green { color: #059669; }
        .summary-item .amount.red { color: #dc2626; }
        .summary-item .label {
          font-size: 11px;
          color: #94a3b8;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .breakdown {
          border: 1px solid #e2e8f0;
          border-radius: 10px;
          overflow: hidden;
        }
        .breakdown .row {
          display: flex;
          justify-content: space-between;
          padding: 10px 16px;
          border-bottom: 1px solid #f1f5f9;
        }
        .breakdown .row:last-child { border-bottom: none; }
        .breakdown .row .label { color: #475569; font-size: 14px; }
        .breakdown .row .value { font-weight: 600; color: #0f172a; font-size: 14px; }
        .breakdown .row.total {
          background: #f8fafc;
          font-weight: 700;
          padding: 12px 16px;
        }
        .breakdown .row.total .label { font-weight: 700; color: #0f172a; }
        .breakdown .row.total .value { color: #059669; font-size: 16px; }
        .footer {
          padding: 16px 40px;
          border-top: 1px solid #e2e8f0;
          text-align: center;
          font-size: 12px;
          color: #94a3b8;
        }
        @media (max-width: 600px) {
          .header { padding: 20px; }
          .content { padding: 20px; }
          .employee-info { grid-template-columns: 1fr; }
          .summary-grid { grid-template-columns: 1fr; }
          .footer { padding: 12px 20px; }
        }
        .print-button {
          position: fixed;
          bottom: 30px;
          right: 30px;
          background: #059669;
          color: white;
          border: none;
          padding: 12px 24px;
          border-radius: 8px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          box-shadow: 0 4px 12px rgba(5, 150, 105, 0.4);
          transition: all 0.3s;
          z-index: 1000;
        }
        .print-button:hover {
          background: #047857;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(5, 150, 105, 0.5);
        }
        @media print {
          body { background: white; padding: 20px; }
          .print-button { display: none; }
          .payslip { box-shadow: none; border: 1px solid #e2e8f0; }
        }
      </style>
    </head>
    <body>
      <button class="print-button" onclick="window.print()">
        🖨️ Print Payslip
      </button>
      <div class="payslip">
        <div class="header">
          <h1>${schoolName}</h1>
          <div class="subtitle">Official Payslip</div>
          <div class="meta">
            <span>📅 ${monthName}</span>
            <span>📄 Payslip #${payroll.id || 'N/A'}</span>
            <span>📆 ${paidDate}</span>
          </div>
        </div>
        <div class="content">
          <div class="employee-info">
            <div>
              <div class="label">Employee</div>
              <div class="value">${employeeName || 'You'}</div>
            </div>
            <div>
              <div class="label">Status</div>
              <div class="value" style="color: #059669;">${payroll.status === 'paid' ? 'Paid' : 'Pending'}</div>
            </div>
          </div>

          <div class="summary-grid">
            <div class="summary-item">
              <div class="label">Total Earnings</div>
              <div class="amount green">${formatCurrency(totalEarnings)}</div>
            </div>
            <div class="summary-item">
              <div class="label">Total Deductions</div>
              <div class="amount red">${formatCurrency(totalDeductions)}</div>
            </div>
            <div class="summary-item">
              <div class="label">Net Pay</div>
              <div class="amount" style="color: #0f172a;">${formatCurrency(netPay)}</div>
            </div>
          </div>

          <div class="breakdown">
            <div class="row">
              <span class="label">Basic Salary</span>
              <span class="value">${formatCurrency(payroll.basic_salary || 0)}</span>
            </div>
            ${payroll.allowances > 0 ? `
            <div class="row">
              <span class="label">Allowances</span>
              <span class="value">${formatCurrency(payroll.allowances)}</span>
            </div>` : ''}
            ${payroll.bonus > 0 ? `
            <div class="row">
              <span class="label">Bonus</span>
              <span class="value">${formatCurrency(payroll.bonus)}</span>
            </div>` : ''}
            ${payroll.deductions > 0 ? `
            <div class="row">
              <span class="label">Deductions</span>
              <span class="value" style="color: #dc2626;">${formatCurrency(payroll.deductions)}</span>
            </div>` : ''}
            ${payroll.tax > 0 ? `
            <div class="row">
              <span class="label">Tax</span>
              <span class="value" style="color: #dc2626;">${formatCurrency(payroll.tax)}</span>
            </div>` : ''}
            <div class="row total">
              <span class="label">Net Pay</span>
              <span class="value">${formatCurrency(netPay)}</span>
            </div>
          </div>
        </div>
        <div class="footer">
          This is a computer-generated payslip. No signature required.
          <br>
          Generated on ${new Date().toLocaleString()}
        </div>
      </div>
    </body>
    </html>
  `;
};
