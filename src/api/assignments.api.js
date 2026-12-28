import api from "@/lib/axiosInstance";

export const fetchSubmissions = (...args) =>
  api.get("/assignments/submissions/", ...args);

export const fetchAssignments = (...args) =>
  api.get("/assignments/assignments/", ...args);
