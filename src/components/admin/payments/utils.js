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

export const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-PK", { year: "numeric", month: "short", day: "numeric" });
};

export const formatTime = (dateString) => {
  if (!dateString) return "";
  return new Date(dateString).toLocaleTimeString("en-PK", { hour: "2-digit", minute: "2-digit" });
};

export const truncateText = (text, maxLen = 14) => {
  if (!text) return "—";
  return text.length > maxLen ? text.slice(0, maxLen) + "..." : text;
};
