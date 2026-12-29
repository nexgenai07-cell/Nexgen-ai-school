/**
 * Accounts and role profiles managed by the school administrator.
 */
import api from "@/lib/axiosInstance";

export const PROFILE_RESOURCES = {
  student: "students",
  teacher: "teachers",
  parent: "parents",
  staff: "staff",
};

/** Teachers and staff need an employee record before their profile can exist. */
const EMPLOYEE_ROLES = ["teacher", "staff"];

export const listResults = async (url) => (await api.get(url)).data.results;

export const listAccounts = () => listResults("/users/users/");

export const listProfiles = (role) => listResults(`/users/${PROFILE_RESOURCES[role]}/`);

/**
 * Creates a login account. The registration endpoint is used because it stores
 * a hashed password, which the user management endpoint does not.
 */
export const createAccount = async ({ name, email, password, role }) =>
  (await api.post("/register/", { name, email, password, role })).data;

export const updateAccount = async (id, { name, email, status }) =>
  (await api.patch(`/users/users/${id}/`, { name, email, status, is_active: status === "active" })).data;

export const deleteAccount = (id) => api.delete(`/users/users/${id}/`);

const findOrCreateEmployee = async (userId, designation) => {
  const employees = await listResults("/hr/employees/");
  const existing = employees.find((employee) => employee.user === userId);
  if (existing) return existing.id;
  const { data } = await api.post("/hr/employees/", { user: userId, ...(designation && { designation }) });
  return data.id;
};

export const createProfile = async (role, userId, values) => {
  const body = { ...values, user: userId };
  if (EMPLOYEE_ROLES.includes(role)) {
    body.employee = await findOrCreateEmployee(userId, values.designation);
  }
  return (await api.post(`/users/${PROFILE_RESOURCES[role]}/`, body)).data;
};

export const updateProfile = async (role, id, values) =>
  (await api.patch(`/users/${PROFILE_RESOURCES[role]}/${id}/`, values)).data;

export const deleteProfile = (role, id) => api.delete(`/users/${PROFILE_RESOURCES[role]}/${id}/`);

/** Returns the registered accounts that no role profile refers to. */
export const listPendingAccounts = async () => {
  const roles = Object.keys(PROFILE_RESOURCES);
  const [accounts, ...profiles] = await Promise.all([listAccounts(), ...roles.map(listProfiles)]);
  const approved = new Set(profiles.flat().map((profile) => profile.user));
  return accounts.filter((account) => roles.includes(account.role) && !approved.has(account.id));
};
