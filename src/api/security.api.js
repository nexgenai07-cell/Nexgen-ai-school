/**
 * API requests for the security feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads access logs.
 * Endpoint: GET /security/access-logs/
 */
export const fetchAccessLogs = (...args) =>
  api.get("/security/access-logs/", ...args);

/**
 * Loads entry exit logs.
 * Endpoint: GET /security/entry-exit-logs/
 */
export const fetchEntryExitLogs = (...args) =>
  api.get("/security/entry-exit-logs/", ...args);

/**
 * Loads visitors.
 * Endpoint: GET /security/visitors/
 */
export const fetchVisitors = (...args) =>
  api.get("/security/visitors/", ...args);

/**
 * Updates visitors by id.
 * Endpoint: PATCH /security/visitors/{id}/
 */
export const updateVisitorsById = (id, ...args) =>
  api.patch(`/security/visitors/${id}/`, ...args);

/**
 * Creates visitors.
 * Endpoint: POST /security/visitors/
 */
export const createVisitors = (...args) =>
  api.post("/security/visitors/", ...args);

/**
 * Removes visitors by id.
 * Endpoint: DELETE /security/visitors/{id}/
 */
export const removeVisitorsById = (id, ...args) =>
  api.delete(`/security/visitors/${id}/`, ...args);
