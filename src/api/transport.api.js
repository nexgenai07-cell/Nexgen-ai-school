import api from "@/lib/axiosInstance";

export const fetchBuses = (...args) =>
  api.get("/transport/buses/", ...args);

export const fetchRoutes = (...args) =>
  api.get("/transport/routes/", ...args);

export const fetchBusStops = (...args) =>
  api.get("/transport/bus-stops/", ...args);

export const fetchBusStudents = (...args) =>
  api.get("/transport/bus-students/", ...args);

export const fetchTransportAttendance = (...args) =>
  api.get("/transport/transport-attendance/", ...args);

export const updateBusesById = (id, ...args) =>
  api.patch(`/transport/buses/${id}/`, ...args);

export const createBuses = (...args) =>
  api.post("/transport/buses/", ...args);

export const removeBusesById = (id, ...args) =>
  api.delete(`/transport/buses/${id}/`, ...args);

export const updateRoutesById = (id, ...args) =>
  api.patch(`/transport/routes/${id}/`, ...args);

export const createRoutes = (...args) =>
  api.post("/transport/routes/", ...args);

export const removeRoutesById = (id, ...args) =>
  api.delete(`/transport/routes/${id}/`, ...args);

export const updateBusStopsById = (id, ...args) =>
  api.patch(`/transport/bus-stops/${id}/`, ...args);

export const createBusStops = (...args) =>
  api.post("/transport/bus-stops/", ...args);

export const removeBusStopsById = (id, ...args) =>
  api.delete(`/transport/bus-stops/${id}/`, ...args);

export const updateBusStudentsById = (id, ...args) =>
  api.patch(`/transport/bus-students/${id}/`, ...args);

export const createBusStudents = (...args) =>
  api.post("/transport/bus-students/", ...args);

export const removeBusStudentsById = (id, ...args) =>
  api.delete(`/transport/bus-students/${id}/`, ...args);

export const updateTransportAttendanceById = (id, ...args) =>
  api.patch(`/transport/transport-attendance/${id}/`, ...args);

export const createTransportAttendance = (...args) =>
  api.post("/transport/transport-attendance/", ...args);

export const removeTransportAttendanceById = (id, ...args) =>
  api.delete(`/transport/transport-attendance/${id}/`, ...args);
