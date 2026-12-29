/**
 * Helper that handles format currency.
 */
export const formatCurrency = (amount) => {
  const numAmount = Number(amount);
  if (isNaN(numAmount) || numAmount === 0) {
    return new Intl.NumberFormat("en-PK", { 
      style: "currency", 
      currency: "PKR", 
      maximumFractionDigits: 0 
    }).format(0);
  }
  return new Intl.NumberFormat("en-PK", { 
    style: "currency", 
    currency: "PKR", 
    maximumFractionDigits: 0 
  }).format(numAmount);
};

/**
 * Helper that handles format date.
 */
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" });
};

/**
 * Helper that handles format time.
 */
export const formatTime = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleTimeString("en-PK", { hour: "2-digit", minute: "2-digit" });
};

/**
 * Helper that handles truncate text.
 */
export const truncateText = (text, maxLen = 14) => {
  if (!text) return "—";
  return text.length > maxLen ? text.slice(0, maxLen) + "..." : text;
};
