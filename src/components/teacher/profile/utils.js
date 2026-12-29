/**
 * Definitions and helpers for utils.
 */

// ─── Helper Functions

// Helper to get teacher name from various possible locations
export const getTeacherName = (profile) => {
  if (!profile) return "Teacher";
  // Check all possible name locations (API fields first)
  return profile.user_name || 
         profile.name || 
         profile.full_name || 
         profile.user?.name || 
         profile.user_data?.name || 
         "Teacher";
};

// Helper to get teacher email from various possible locations
export const getTeacherEmail = (profile) => {
  if (!profile) return "No email";
  return profile.email || 
         profile.user?.email || 
         profile.user_data?.email || 
         profile.user_email ||
         "No email";
};

/**
 * Loads initials.
 */
export const getInitials = (name) => {
  if (!name || name === "Teacher") return "T";
  return name.split(" ").slice(0, 2).map((n) => n[0]).join("").toUpperCase() || "T";
};

/**
 * Helper that handles format date.
 */
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  try {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return "—";
  }
};
