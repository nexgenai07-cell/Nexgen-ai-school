/**
 * API requests for the attendance feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads behavior logs by id.
 * Endpoint: GET /attendance/behavior-logs/{id}
 */
export const fetchBehaviorLogsById = (id, ...args) =>
  api.get(`/attendance/behavior-logs/${id}`, ...args);

/**
 * Loads behavior logs.
 * Endpoint: GET /attendance/behavior-logs/
 */
export const fetchBehaviorLogs = (...args) =>
  api.get("/attendance/behavior-logs/", ...args);
