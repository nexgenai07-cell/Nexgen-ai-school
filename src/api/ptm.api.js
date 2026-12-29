/**
 * API requests for the ptm feature.
 */

import api from "@/lib/axiosInstance";

/**
 * Loads ptm.
 * Endpoint: GET /ptm/ptm/
 */
export const fetchPtm = (...args) =>
  api.get("/ptm/ptm/", ...args);

/**
 * Loads ptm meetings.
 * Endpoint: GET /ptm/ptm-meetings/
 */
export const fetchPtmMeetings = (...args) =>
  api.get("/ptm/ptm-meetings/", ...args);

/**
 * Loads ptm attendees.
 * Endpoint: GET /ptm/ptm-attendees/
 */
export const fetchPtmAttendees = (...args) =>
  api.get("/ptm/ptm-attendees/", ...args);

/**
 * Updates ptm by id.
 * Endpoint: PATCH /ptm/ptm/{id}/
 */
export const updatePtmById = (id, ...args) =>
  api.patch(`/ptm/ptm/${id}/`, ...args);

/**
 * Creates ptm.
 * Endpoint: POST /ptm/ptm/
 */
export const createPtm = (...args) =>
  api.post("/ptm/ptm/", ...args);

/**
 * Removes ptm by id.
 * Endpoint: DELETE /ptm/ptm/{id}/
 */
export const removePtmById = (id, ...args) =>
  api.delete(`/ptm/ptm/${id}/`, ...args);

/**
 * Updates ptm meetings by id.
 * Endpoint: PATCH /ptm/ptm-meetings/{id}/
 */
export const updatePtmMeetingsById = (id, ...args) =>
  api.patch(`/ptm/ptm-meetings/${id}/`, ...args);

/**
 * Creates ptm meetings.
 * Endpoint: POST /ptm/ptm-meetings/
 */
export const createPtmMeetings = (...args) =>
  api.post("/ptm/ptm-meetings/", ...args);

/**
 * Removes ptm meetings by id.
 * Endpoint: DELETE /ptm/ptm-meetings/{id}/
 */
export const removePtmMeetingsById = (id, ...args) =>
  api.delete(`/ptm/ptm-meetings/${id}/`, ...args);

/**
 * Creates ptm attendees.
 * Endpoint: POST /ptm/ptm-attendees/
 */
export const createPtmAttendees = (...args) =>
  api.post("/ptm/ptm-attendees/", ...args);

/**
 * Updates ptm attendees by id.
 * Endpoint: PATCH /ptm/ptm-attendees/{attendeeId}/
 */
export const updatePtmAttendeesById = (attendeeId, ...args) =>
  api.patch(`/ptm/ptm-attendees/${attendeeId}/`, ...args);

/**
 * Removes ptm attendees by id.
 * Endpoint: DELETE /ptm/ptm-attendees/{id}/
 */
export const removePtmAttendeesById = (id, ...args) =>
  api.delete(`/ptm/ptm-attendees/${id}/`, ...args);
