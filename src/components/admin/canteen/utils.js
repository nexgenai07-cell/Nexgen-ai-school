/**
 * Definitions and helpers for utils.
 */

// --- Helper Functions
export const formatCurrency = (amount) => {
  const numAmount = Number(amount);
  if (isNaN(numAmount) || numAmount === 0) {
    return new Intl.NumberFormat("en-PK", {
      style: "currency",
      currency: "PKR",
      maximumFractionDigits: 0,
    }).format(0);
  }
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(numAmount);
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
 * Loads status color.
 */
export const getStatusColor = (status, stock) => {
  if (status === "available" && stock > 0) {
    return "bg-emerald-50 text-emerald-700 border-emerald-200";
  } else if (status === "unavailable" || stock === 0) {
    return "bg-red-50 text-red-700 border-red-200";
  } else if (stock <= 5) {
    return "bg-amber-50 text-amber-700 border-amber-200";
  }
  return "bg-gray-50 text-gray-700 border-gray-200";
};

/**
 * Loads status label.
 */
export const getStatusLabel = (status, stock) => {
  if (status === "unavailable" || stock === 0) return "Out of Stock";
  if (stock <= 5) return "Low Stock";
  return "Available";
};
