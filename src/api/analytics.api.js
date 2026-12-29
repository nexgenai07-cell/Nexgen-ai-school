/**
 * API requests for the analytics feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Creates predictions.
 * Endpoint: POST /analytics/predictions/
 */
export const createPredictions = (...args) =>
  api.post("/analytics/predictions/", ...args);

/**
 * Removes predictions by id.
 * Endpoint: DELETE /analytics/predictions/{id}/
 */
export const removePredictionsById = (id, ...args) =>
  api.delete(`/analytics/predictions/${id}/`, ...args);
