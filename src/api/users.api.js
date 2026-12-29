/**
 * API requests for the users feature.
 */

import api from "@/lib/axiosInstance";

/** Profile records carry the person's name as `user_name`; screens read `name`. */
const withName = (response) => {
  const list = response.data?.results;
  if (list) list.forEach((item) => { item.name = item.name || item.user_name; });
  return response;
};

/**
 * Loads students.
 * Endpoint: GET /users/students/
 */
export const fetchStudents = (...args) =>
  api.get("/users/students/", ...args).then(withName);

/**
 * Loads teachers.
 * Endpoint: GET /users/teachers/
 */
export const fetchTeachers = (...args) =>
  api.get("/users/teachers/", ...args).then(withName);

/**
 * Loads parents.
 * Endpoint: GET /users/parents/
 */
export const fetchParents = (...args) =>
  api.get("/users/parents/", ...args).then(withName);

/**
 * Loads staff.
 * Endpoint: GET /users/staff/
 */
export const fetchStaff = (...args) =>
  api.get("/users/staff/", ...args);

/**
 * Loads users.
 * Endpoint: GET /users/users/
 */
export const fetchUsers = (...args) =>
  api.get("/users/users/", ...args);

/**
 * Loads users by id.
 * Endpoint: GET /users/users/{userId}/
 */
export const fetchUsersById = (userId, ...args) =>
  api.get(`/users/users/${userId}/`, ...args);

/**
 * Updates users by id.
 * Endpoint: PATCH /users/users/{id}/
 */
export const updateUsersById = (id, ...args) =>
  api.patch(`/users/users/${id}/`, ...args);

/**
 * Updates users by id change password.
 * Endpoint: PATCH /users/users/{id}/change-password/
 */
export const updateUsersByIdChangePassword = (id, ...args) =>
  api.patch(`/users/users/${id}/change-password/`, ...args);

/**
 * Removes users by id.
 * Endpoint: DELETE /users/users/{id}/
 */
export const removeUsersById = (id, ...args) =>
  api.delete(`/users/users/${id}/`, ...args);
