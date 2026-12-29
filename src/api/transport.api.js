/**
 * API requests for the transport feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads buses.
 * Endpoint: GET /transport/buses/
 */
export const fetchBuses = (...args) =>
  api.get("/transport/buses/", ...args);

/**
 * Loads routes.
 * Endpoint: GET /transport/routes/
 */
export const fetchRoutes = (...args) =>
  api.get("/transport/routes/", ...args);

/**
 * Loads bus stops.
 * Endpoint: GET /transport/bus-stops/
 */
export const fetchBusStops = (...args) =>
  api.get("/transport/bus-stops/", ...args);

/**
 * Loads bus students.
 * Endpoint: GET /transport/bus-students/
 */
export const fetchBusStudents = (...args) =>
  api.get("/transport/bus-students/", ...args);

/**
 * Loads transport attendance.
 * Endpoint: GET /transport/transport-attendance/
 */
export const fetchTransportAttendance = (...args) =>
  api.get("/transport/transport-attendance/", ...args);

/**
 * Updates buses by id.
 * Endpoint: PATCH /transport/buses/{id}/
 */
export const updateBusesById = (id, ...args) =>
  api.patch(`/transport/buses/${id}/`, ...args);

/**
 * Creates buses.
 * Endpoint: POST /transport/buses/
 */
export const createBuses = (...args) =>
  api.post("/transport/buses/", ...args);

/**
 * Removes buses by id.
 * Endpoint: DELETE /transport/buses/{id}/
 */
export const removeBusesById = (id, ...args) =>
  api.delete(`/transport/buses/${id}/`, ...args);

/**
 * Updates routes by id.
 * Endpoint: PATCH /transport/routes/{id}/
 */
export const updateRoutesById = (id, ...args) =>
  api.patch(`/transport/routes/${id}/`, ...args);

/**
 * Creates routes.
 * Endpoint: POST /transport/routes/
 */
export const createRoutes = (...args) =>
  api.post("/transport/routes/", ...args);

/**
 * Removes routes by id.
 * Endpoint: DELETE /transport/routes/{id}/
 */
export const removeRoutesById = (id, ...args) =>
  api.delete(`/transport/routes/${id}/`, ...args);

/**
 * Updates bus stops by id.
 * Endpoint: PATCH /transport/bus-stops/{id}/
 */
export const updateBusStopsById = (id, ...args) =>
  api.patch(`/transport/bus-stops/${id}/`, ...args);

/**
 * Creates bus stops.
 * Endpoint: POST /transport/bus-stops/
 */
export const createBusStops = (...args) =>
  api.post("/transport/bus-stops/", ...args);

/**
 * Removes bus stops by id.
 * Endpoint: DELETE /transport/bus-stops/{id}/
 */
export const removeBusStopsById = (id, ...args) =>
  api.delete(`/transport/bus-stops/${id}/`, ...args);

/**
 * Updates bus students by id.
 * Endpoint: PATCH /transport/bus-students/{id}/
 */
export const updateBusStudentsById = (id, ...args) =>
  api.patch(`/transport/bus-students/${id}/`, ...args);

/**
 * Creates bus students.
 * Endpoint: POST /transport/bus-students/
 */
export const createBusStudents = (...args) =>
  api.post("/transport/bus-students/", ...args);

/**
 * Removes bus students by id.
 * Endpoint: DELETE /transport/bus-students/{id}/
 */
export const removeBusStudentsById = (id, ...args) =>
  api.delete(`/transport/bus-students/${id}/`, ...args);

/**
 * Updates transport attendance by id.
 * Endpoint: PATCH /transport/transport-attendance/{id}/
 */
export const updateTransportAttendanceById = (id, ...args) =>
  api.patch(`/transport/transport-attendance/${id}/`, ...args);

/**
 * Creates transport attendance.
 * Endpoint: POST /transport/transport-attendance/
 */
export const createTransportAttendance = (...args) =>
  api.post("/transport/transport-attendance/", ...args);

/**
 * Removes transport attendance by id.
 * Endpoint: DELETE /transport/transport-attendance/{id}/
 */
export const removeTransportAttendanceById = (id, ...args) =>
  api.delete(`/transport/transport-attendance/${id}/`, ...args);
