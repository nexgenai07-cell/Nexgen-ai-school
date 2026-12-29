/**
 * API requests for the canteen feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads menu items.
 * Endpoint: GET /canteen/menu-items/
 */
export const fetchMenuItems = (...args) =>
  api.get("/canteen/menu-items/", ...args);

/**
 * Loads categories.
 * Endpoint: GET /canteen/categories/
 */
export const fetchCategories = (...args) =>
  api.get("/canteen/categories/", ...args);

/**
 * Loads order items.
 * Endpoint: GET /canteen/order-items/
 */
export const fetchOrderItems = (...args) =>
  api.get("/canteen/order-items/", ...args);

/**
 * Updates categories by id.
 * Endpoint: PATCH /canteen/categories/{id}/
 */
export const updateCategoriesById = (id, ...args) =>
  api.patch(`/canteen/categories/${id}/`, ...args);

/**
 * Creates categories.
 * Endpoint: POST /canteen/categories/
 */
export const createCategories = (...args) =>
  api.post("/canteen/categories/", ...args);

/**
 * Updates menu items by id.
 * Endpoint: PATCH /canteen/menu-items/{id}/
 */
export const updateMenuItemsById = (id, ...args) =>
  api.patch(`/canteen/menu-items/${id}/`, ...args);

/**
 * Creates menu items.
 * Endpoint: POST /canteen/menu-items/
 */
export const createMenuItems = (...args) =>
  api.post("/canteen/menu-items/", ...args);

/**
 * Creates order items.
 * Endpoint: POST /canteen/order-items/
 */
export const createOrderItems = (...args) =>
  api.post("/canteen/order-items/", ...args);

/**
 * Updates order items by id.
 * Endpoint: PATCH /canteen/order-items/{orderId}/
 */
export const updateOrderItemsById = (orderId, ...args) =>
  api.patch(`/canteen/order-items/${orderId}/`, ...args);
