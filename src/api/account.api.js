/**
 * Identifies the signed in account.
 *
 * The login response carries tokens only, so the role is established from the
 * backend: administrators can read their own user record, and every other role
 * has a dedicated profile endpoint that rejects all other roles.
 */
import api from "@/lib/axiosInstance";

const PROFILE_RESOURCES = {
  student: "students",
  teacher: "teachers",
  parent: "parents",
  staff: "staff",
};

/** Role checks are expected to fail for some roles, so no load error is shown for them. */
const quiet = { skipErrorReport: true };

/** Reads the user id stored inside the access token. */
export const getUserIdFromToken = (token) => {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(payload.padEnd(Math.ceil(payload.length / 4) * 4, "="))).user_id ?? null;
  } catch {
    return null;
  }
};

/** Returns the account when the role matches, otherwise null. */
const probeProfile = async (role, userId) => {
  try {
    const { data } = await api.get(`/users/${PROFILE_RESOURCES[role]}/me/`, quiet);
    return {
      ...data,
      id: userId,
      profile_id: data?.id ?? null,
      role,
    };
  } catch (error) {
    const status = error.response?.status;
    if (status === 403) return null;
    // The role matches but the school has not created the profile record yet.
    if (status === 404 && error.response.originalData?.error) {
      return { id: userId, profile_id: null, role };
    }
    throw error;
  }
};

const probeAdmin = async (userId) => {
  try {
    const { data } = await api.get(`/users/users/${userId}/`, quiet);
    return { ...data, role: data.role };
  } catch (error) {
    if (error.response?.status === 403) return null;
    throw error;
  }
};

/**
 * Returns the signed in account including its verified role.
 * The expected role is checked first to keep the number of requests low.
 */
export const fetchCurrentAccount = async (token, expectedRole) => {
  const userId = getUserIdFromToken(token);
  if (!userId) throw new Error("The session token is not valid. Please sign in again.");

  const roles = ["admin", ...Object.keys(PROFILE_RESOURCES)];
  const ordered = roles.includes(expectedRole)
    ? [expectedRole, ...roles.filter((role) => role !== expectedRole)]
    : roles;

  for (const role of ordered) {
    const account = role === "admin" ? await probeAdmin(userId) : await probeProfile(role, userId);
    if (account) return account;
  }

  throw new Error("No role is assigned to this account. Please contact the school office.");
};

/** Returns the school resolved for the current session. */
export const fetchCurrentSchool = async () => {
  const { data } = await api.get("/tenants/current/", quiet);
  return data;
};
