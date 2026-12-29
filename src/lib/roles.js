/**
 * Account roles known to the application and the home page of each one.
 */

export const ROLE_LABELS = {
  admin: "Admin",
  teacher: "Teacher",
  student: "Student",
  parent: "Parent",
  staff: "Staff",
};

/** Returns the role in the lower case form used throughout the application. */
export const normalizeRole = (role) => {
  const value = String(role || "").toLowerCase();
  return value in ROLE_LABELS ? value : null;
};

/** Returns the landing page for a role, or the sign in page when the role is unknown. */
export const getHomePath = (role) => {
  const value = normalizeRole(role);
  return value ? `/${value}/dashboard` : "/login";
};
