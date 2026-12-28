/**
 * API requests for the academics feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads class subjects.
 * Endpoint: GET /academics/class-subjects/
 */
export const fetchClassSubjects = (...args) =>
  api.get("/academics/class-subjects/", ...args);

/**
 * Loads classes.
 * Endpoint: GET /academics/classes/
 */
export const fetchClasses = (...args) =>
  api.get("/academics/classes/", ...args);

/**
 * Loads subjects.
 * Endpoint: GET /academics/subjects/
 */
export const fetchSubjects = (...args) =>
  api.get("/academics/subjects/", ...args);

/**
 * Updates class subjects by id.
 * Endpoint: PATCH /academics/class-subjects/{id}/
 */
export const updateClassSubjectsById = (id, ...args) =>
  api.patch(`/academics/class-subjects/${id}/`, ...args);

/**
 * Creates class subjects.
 * Endpoint: POST /academics/class-subjects/
 */
export const createClassSubjects = (...args) =>
  api.post("/academics/class-subjects/", ...args);

/**
 * Removes class subjects by id.
 * Endpoint: DELETE /academics/class-subjects/{id}/
 */
export const removeClassSubjectsById = (id, ...args) =>
  api.delete(`/academics/class-subjects/${id}/`, ...args);

/**
 * Updates classes by id.
 * Endpoint: PATCH /academics/classes/{id}/
 */
export const updateClassesById = (id, ...args) =>
  api.patch(`/academics/classes/${id}/`, ...args);

/**
 * Creates classes.
 * Endpoint: POST /academics/classes/
 */
export const createClasses = (...args) =>
  api.post("/academics/classes/", ...args);

/**
 * Removes classes by id.
 * Endpoint: DELETE /academics/classes/{id}/
 */
export const removeClassesById = (id, ...args) =>
  api.delete(`/academics/classes/${id}/`, ...args);

/**
 * Loads rooms.
 * Endpoint: GET /academics/rooms/
 */
export const fetchRooms = (...args) =>
  api.get("/academics/rooms/", ...args);

/**
 * Updates rooms by id.
 * Endpoint: PATCH /academics/rooms/{id}/
 */
export const updateRoomsById = (id, ...args) =>
  api.patch(`/academics/rooms/${id}/`, ...args);

/**
 * Creates rooms.
 * Endpoint: POST /academics/rooms/
 */
export const createRooms = (...args) =>
  api.post("/academics/rooms/", ...args);

/**
 * Removes rooms by id.
 * Endpoint: DELETE /academics/rooms/{id}/
 */
export const removeRoomsById = (id, ...args) =>
  api.delete(`/academics/rooms/${id}/`, ...args);

/**
 * Loads sections.
 * Endpoint: GET /academics/sections/
 */
export const fetchSections = (...args) =>
  api.get("/academics/sections/", ...args);

/**
 * Updates sections by id.
 * Endpoint: PATCH /academics/sections/{id}/
 */
export const updateSectionsById = (id, ...args) =>
  api.patch(`/academics/sections/${id}/`, ...args);

/**
 * Creates sections.
 * Endpoint: POST /academics/sections/
 */
export const createSections = (...args) =>
  api.post("/academics/sections/", ...args);

/**
 * Removes sections by id.
 * Endpoint: DELETE /academics/sections/{id}/
 */
export const removeSectionsById = (id, ...args) =>
  api.delete(`/academics/sections/${id}/`, ...args);

/**
 * Updates subjects by id.
 * Endpoint: PATCH /academics/subjects/{id}/
 */
export const updateSubjectsById = (id, ...args) =>
  api.patch(`/academics/subjects/${id}/`, ...args);

/**
 * Creates subjects.
 * Endpoint: POST /academics/subjects/
 */
export const createSubjects = (...args) =>
  api.post("/academics/subjects/", ...args);

/**
 * Removes subjects by id.
 * Endpoint: DELETE /academics/subjects/{id}/
 */
export const removeSubjectsById = (id, ...args) =>
  api.delete(`/academics/subjects/${id}/`, ...args);

/**
 * Loads timetable.
 * Endpoint: GET /academics/timetable/
 */
export const fetchTimetable = (...args) =>
  api.get("/academics/timetable/", ...args);

/**
 * Updates timetable by id.
 * Endpoint: PATCH /academics/timetable/{id}/
 */
export const updateTimetableById = (id, ...args) =>
  api.patch(`/academics/timetable/${id}/`, ...args);

/**
 * Creates timetable.
 * Endpoint: POST /academics/timetable/
 */
export const createTimetable = (...args) =>
  api.post("/academics/timetable/", ...args);

/**
 * Removes timetable by id.
 * Endpoint: DELETE /academics/timetable/{id}/
 */
export const removeTimetableById = (id, ...args) =>
  api.delete(`/academics/timetable/${id}/`, ...args);
