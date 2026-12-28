import api from "@/lib/axiosInstance";

export const fetchPtm = (...args) =>
  api.get("/ptm/ptm/", ...args);

export const fetchPtmMeetings = (...args) =>
  api.get("/ptm/ptm-meetings/", ...args);

export const fetchPtmAttendees = (...args) =>
  api.get("/ptm/ptm-attendees/", ...args);

export const updatePtmById = (id, ...args) =>
  api.patch(`/ptm/ptm/${id}/`, ...args);

export const createPtm = (...args) =>
  api.post("/ptm/ptm/", ...args);

export const removePtmById = (id, ...args) =>
  api.delete(`/ptm/ptm/${id}/`, ...args);

export const updatePtmMeetingsById = (id, ...args) =>
  api.patch(`/ptm/ptm-meetings/${id}/`, ...args);

export const createPtmMeetings = (...args) =>
  api.post("/ptm/ptm-meetings/", ...args);

export const removePtmMeetingsById = (id, ...args) =>
  api.delete(`/ptm/ptm-meetings/${id}/`, ...args);

export const createPtmAttendees = (...args) =>
  api.post("/ptm/ptm-attendees/", ...args);

export const updatePtmAttendeesById = (attendeeId, ...args) =>
  api.patch(`/ptm/ptm-attendees/${attendeeId}/`, ...args);

export const removePtmAttendeesById = (id, ...args) =>
  api.delete(`/ptm/ptm-attendees/${id}/`, ...args);
