/**
 * API requests for the system feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads health.
 * Endpoint: GET /system/health/
 */
export const fetchHealth = (...args) =>
  api.get("/system/health/", ...args);
