import api from "@/lib/axiosInstance";

export const fetchAccessLogs = (...args) =>
  api.get("/security/access-logs/", ...args);

export const fetchEntryExitLogs = (...args) =>
  api.get("/security/entry-exit-logs/", ...args);

export const fetchVisitors = (...args) =>
  api.get("/security/visitors/", ...args);

export const updateVisitorsById = (id, ...args) =>
  api.patch(`/security/visitors/${id}/`, ...args);

export const createVisitors = (...args) =>
  api.post("/security/visitors/", ...args);

export const removeVisitorsById = (id, ...args) =>
  api.delete(`/security/visitors/${id}/`, ...args);
