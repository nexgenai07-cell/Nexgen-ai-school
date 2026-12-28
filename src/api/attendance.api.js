import api from "@/lib/axiosInstance";

export const fetchBehaviorLogsById = (id, ...args) =>
  api.get(`/attendance/behavior-logs/${id}`, ...args);

export const fetchBehaviorLogs = (...args) =>
  api.get("/attendance/behavior-logs/", ...args);
