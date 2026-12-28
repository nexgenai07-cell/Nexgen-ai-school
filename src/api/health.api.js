/**
 * API requests for the health feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads health.
 * Endpoint: GET /health/
 */
export const fetchHealth = (...args) =>
  api.get("/health/", ...args);
