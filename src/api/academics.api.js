import api from "@/lib/axiosInstance";

export const fetchClassSubjects = (...args) =>
  api.get("/academics/class-subjects/", ...args);

export const fetchClasses = (...args) =>
  api.get("/academics/classes/", ...args);

export const fetchSubjects = (...args) =>
  api.get("/academics/subjects/", ...args);

export const updateClassSubjectsById = (id, ...args) =>
  api.patch(`/academics/class-subjects/${id}/`, ...args);

export const createClassSubjects = (...args) =>
  api.post("/academics/class-subjects/", ...args);

export const removeClassSubjectsById = (id, ...args) =>
  api.delete(`/academics/class-subjects/${id}/`, ...args);

export const updateClassesById = (id, ...args) =>
  api.patch(`/academics/classes/${id}/`, ...args);

export const createClasses = (...args) =>
  api.post("/academics/classes/", ...args);

export const removeClassesById = (id, ...args) =>
  api.delete(`/academics/classes/${id}/`, ...args);

export const fetchRooms = (...args) =>
  api.get("/academics/rooms/", ...args);

export const updateRoomsById = (id, ...args) =>
  api.patch(`/academics/rooms/${id}/`, ...args);

export const createRooms = (...args) =>
  api.post("/academics/rooms/", ...args);

export const removeRoomsById = (id, ...args) =>
  api.delete(`/academics/rooms/${id}/`, ...args);

export const fetchSections = (...args) =>
  api.get("/academics/sections/", ...args);

export const updateSectionsById = (id, ...args) =>
  api.patch(`/academics/sections/${id}/`, ...args);

export const createSections = (...args) =>
  api.post("/academics/sections/", ...args);

export const removeSectionsById = (id, ...args) =>
  api.delete(`/academics/sections/${id}/`, ...args);

export const updateSubjectsById = (id, ...args) =>
  api.patch(`/academics/subjects/${id}/`, ...args);

export const createSubjects = (...args) =>
  api.post("/academics/subjects/", ...args);

export const removeSubjectsById = (id, ...args) =>
  api.delete(`/academics/subjects/${id}/`, ...args);

export const fetchTimetable = (...args) =>
  api.get("/academics/timetable/", ...args);

export const updateTimetableById = (id, ...args) =>
  api.patch(`/academics/timetable/${id}/`, ...args);

export const createTimetable = (...args) =>
  api.post("/academics/timetable/", ...args);

export const removeTimetableById = (id, ...args) =>
  api.delete(`/academics/timetable/${id}/`, ...args);
