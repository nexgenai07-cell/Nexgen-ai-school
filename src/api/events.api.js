/**
 * API requests for the events feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads events.
 * Endpoint: GET /events/events/
 */
export const fetchEvents = (...args) =>
  api.get("/events/events/", ...args);

/**
 * Loads event participation.
 * Endpoint: GET /events/event-participation/
 */
export const fetchEventParticipation = (...args) =>
  api.get("/events/event-participation/", ...args);

/**
 * Creates events.
 * Endpoint: POST /events/events/
 */
export const createEvents = (...args) =>
  api.post("/events/events/", ...args);

/**
 * Removes events by id.
 * Endpoint: DELETE /events/events/{id}/
 */
export const removeEventsById = (id, ...args) =>
  api.delete(`/events/events/${id}/`, ...args);

/**
 * Loads event participation query.
 * Endpoint: GET /events/event-participation/?event={eventId}
 */
export const fetchEventParticipationQuery = (eventId, ...args) =>
  api.get(`/events/event-participation/?event=${eventId}`, ...args);

/**
 * Updates events by id.
 * Endpoint: PATCH /events/events/{id}/
 */
export const updateEventsById = (id, ...args) =>
  api.patch(`/events/events/${id}/`, ...args);

/**
 * Creates event participation.
 * Endpoint: POST /events/event-participation/
 */
export const createEventParticipation = (...args) =>
  api.post("/events/event-participation/", ...args);

/**
 * Removes event participation by id.
 * Endpoint: DELETE /events/event-participation/{participantId}/
 */
export const removeEventParticipationById = (participantId, ...args) =>
  api.delete(`/events/event-participation/${participantId}/`, ...args);
