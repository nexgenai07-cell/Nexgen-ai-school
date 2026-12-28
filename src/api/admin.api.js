import api from "@/lib/axiosInstance";

export const fetchNotifications = (...args) =>
  api.get("/admin/notifications", ...args);

export const fetchNotificationsUnreadCount = (...args) =>
  api.get("/admin/notifications/unread-count", ...args);

export const replaceNotificationsByIdRead = (id, ...args) =>
  api.put(`/admin/notifications/${id}/read`, ...args);

export const replaceNotificationsReadAll = (...args) =>
  api.put("/admin/notifications/read-all", ...args);

export const createNotifications = (...args) =>
  api.post("/admin/notifications", ...args);
