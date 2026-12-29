/**
 * API requests for the admin feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads notifications.
 * Endpoint: GET /admin/notifications
 */
export const fetchNotifications = (...args) =>
  api.get("/admin/notifications", ...args);

/**
 * Loads notifications unread count.
 * Endpoint: GET /admin/notifications/unread-count
 */
export const fetchNotificationsUnreadCount = (...args) =>
  api.get("/admin/notifications/unread-count", ...args);

/**
 * Handles the replace notifications by id read operation.
 * Endpoint: PUT /admin/notifications/{id}/read
 */
export const replaceNotificationsByIdRead = (id, ...args) =>
  api.put(`/admin/notifications/${id}/read`, ...args);

/**
 * Handles the replace notifications read all operation.
 * Endpoint: PUT /admin/notifications/read-all
 */
export const replaceNotificationsReadAll = (...args) =>
  api.put("/admin/notifications/read-all", ...args);

/**
 * Creates notifications.
 * Endpoint: POST /admin/notifications
 */
export const createNotifications = (...args) =>
  api.post("/admin/notifications", ...args);
