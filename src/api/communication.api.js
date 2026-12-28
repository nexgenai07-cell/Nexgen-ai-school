/**
 * API requests for the communication feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads messages.
 * Endpoint: GET /communication/messages/
 */
export const fetchMessages = (...args) =>
  api.get("/communication/messages/", ...args);

/**
 * Loads notifications.
 * Endpoint: GET /communication/notifications/
 */
export const fetchNotifications = (...args) =>
  api.get("/communication/notifications/", ...args);

/**
 * Creates messages.
 * Endpoint: POST /communication/messages/
 */
export const createMessages = (...args) =>
  api.post("/communication/messages/", ...args);

/**
 * Removes messages by id.
 * Endpoint: DELETE /communication/messages/{id}/
 */
export const removeMessagesById = (id, ...args) =>
  api.delete(`/communication/messages/${id}/`, ...args);

/**
 * Updates notifications by id.
 * Endpoint: PATCH /communication/notifications/{id}/
 */
export const updateNotificationsById = (id, ...args) =>
  api.patch(`/communication/notifications/${id}/`, ...args);

/**
 * Removes notifications by id.
 * Endpoint: DELETE /communication/notifications/{id}/
 */
export const removeNotificationsById = (id, ...args) =>
  api.delete(`/communication/notifications/${id}/`, ...args);

/**
 * Creates notifications.
 * Endpoint: POST /communication/notifications/
 */
export const createNotifications = (...args) =>
  api.post("/communication/notifications/", ...args);

/**
 * Creates notifications mark all read.
 * Endpoint: POST /communication/notifications/mark-all-read/
 */
export const createNotificationsMarkAllRead = (...args) =>
  api.post("/communication/notifications/mark-all-read/", ...args);
