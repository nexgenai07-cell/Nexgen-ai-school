/**
 * Helper that handles format date.
 */
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

/**
 * Helper that handles format date time.
 */
export const formatDateTime = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

/**
 * Helper that handles format time.
 */
export const formatTime = (timeString) => {
  if (!timeString) return "—";
  return new Date(`2000-01-01T${timeString}`).toLocaleTimeString("en-PK", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
