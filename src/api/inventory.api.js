import api from "@/lib/axiosInstance";

export const fetchItems = (...args) =>
  api.get("/inventory/items/", ...args);

export const createItems = (...args) =>
  api.post("/inventory/items/", ...args);
