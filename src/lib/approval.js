/**
 * An account is approved once the school has created its role profile.
 * Administrators have no profile record and are always approved.
 */
export const isAwaitingApproval = (user) =>
  Boolean(user) && user.role !== "admin" && user.profile_id === null;
