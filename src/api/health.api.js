import api from "@/lib/axiosInstance";

export const fetchHealth = (...args) =>
  api.get("/health/", ...args);
