/**
 * API requests for the inventory feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads items.
 * Endpoint: GET /inventory/items/
 */
export const fetchItems = (...args) =>
  api.get("/inventory/items/", ...args);

/**
 * Creates items.
 * Endpoint: POST /inventory/items/
 */
export const createItems = (...args) =>
  api.post("/inventory/items/", ...args);
