import api from "@/lib/axiosInstance";

export const fetchMessages = (...args) =>
  api.get("/communication/messages/", ...args);

export const fetchNotifications = (...args) =>
  api.get("/communication/notifications/", ...args);

export const createMessages = (...args) =>
  api.post("/communication/messages/", ...args);

export const removeMessagesById = (id, ...args) =>
  api.delete(`/communication/messages/${id}/`, ...args);

export const updateNotificationsById = (id, ...args) =>
  api.patch(`/communication/notifications/${id}/`, ...args);

export const removeNotificationsById = (id, ...args) =>
  api.delete(`/communication/notifications/${id}/`, ...args);

export const createNotifications = (...args) =>
  api.post("/communication/notifications/", ...args);

export const createNotificationsMarkAllRead = (...args) =>
  api.post("/communication/notifications/mark-all-read/", ...args);
