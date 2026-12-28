import api from "@/lib/axiosInstance";

export const createPredictions = (...args) =>
  api.post("/analytics/predictions/", ...args);

export const removePredictionsById = (id, ...args) =>
  api.delete(`/analytics/predictions/${id}/`, ...args);
