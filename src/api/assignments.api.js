/**
 * API requests for the assignments feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads submissions.
 * Endpoint: GET /assignments/submissions/
 */
export const fetchSubmissions = (...args) =>
  api.get("/assignments/submissions/", ...args);

/**
 * Loads assignments.
 * Endpoint: GET /assignments/assignments/
 */
export const fetchAssignments = (...args) =>
  api.get("/assignments/assignments/", ...args);
