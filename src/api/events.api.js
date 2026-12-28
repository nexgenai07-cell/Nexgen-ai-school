import api from "@/lib/axiosInstance";

export const fetchEvents = (...args) =>
  api.get("/events/events/", ...args);

export const fetchEventParticipation = (...args) =>
  api.get("/events/event-participation/", ...args);

export const createEvents = (...args) =>
  api.post("/events/events/", ...args);

export const removeEventsById = (id, ...args) =>
  api.delete(`/events/events/${id}/`, ...args);

export const fetchEventParticipationQuery = (eventId, ...args) =>
  api.get(`/events/event-participation/?event=${eventId}`, ...args);

export const updateEventsById = (id, ...args) =>
  api.patch(`/events/events/${id}/`, ...args);

export const createEventParticipation = (...args) =>
  api.post("/events/event-participation/", ...args);

export const removeEventParticipationById = (participantId, ...args) =>
  api.delete(`/events/event-participation/${participantId}/`, ...args);
