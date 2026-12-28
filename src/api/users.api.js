import api from "@/lib/axiosInstance";

export const fetchStudents = (...args) =>
  api.get("/users/students/", ...args);

export const fetchTeachers = (...args) =>
  api.get("/users/teachers/", ...args);

export const fetchParents = (...args) =>
  api.get("/users/parents/", ...args);

export const fetchStaff = (...args) =>
  api.get("/users/staff/", ...args);

export const fetchUsers = (...args) =>
  api.get("/users/users/", ...args);

export const fetchUsersById = (userId, ...args) =>
  api.get(`/users/users/${userId}/`, ...args);

export const updateUsersById = (id, ...args) =>
  api.patch(`/users/users/${id}/`, ...args);

export const updateUsersByIdChangePassword = (id, ...args) =>
  api.patch(`/users/users/${id}/change-password/`, ...args);

export const removeUsersById = (id, ...args) =>
  api.delete(`/users/users/${id}/`, ...args);
