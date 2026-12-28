import api from "@/lib/axiosInstance";

export const fetchMenuItems = (...args) =>
  api.get("/canteen/menu-items/", ...args);

export const fetchCategories = (...args) =>
  api.get("/canteen/categories/", ...args);

export const fetchOrderItems = (...args) =>
  api.get("/canteen/order-items/", ...args);

export const updateCategoriesById = (id, ...args) =>
  api.patch(`/canteen/categories/${id}/`, ...args);

export const createCategories = (...args) =>
  api.post("/canteen/categories/", ...args);

export const updateMenuItemsById = (id, ...args) =>
  api.patch(`/canteen/menu-items/${id}/`, ...args);

export const createMenuItems = (...args) =>
  api.post("/canteen/menu-items/", ...args);

export const createOrderItems = (...args) =>
  api.post("/canteen/order-items/", ...args);

export const updateOrderItemsById = (orderId, ...args) =>
  api.patch(`/canteen/order-items/${orderId}/`, ...args);
