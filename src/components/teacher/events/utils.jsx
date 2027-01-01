/**
 * Event module helpers.
 */

import { EVENT_TYPES } from "./constants";

/** Today's date as YYYY-MM-DD in local time. */
const today = () => new Date().toLocaleDateString("en-CA");

/** Normalises list responses (array, { results } or { data }) into an array. */
export const extractArray = (payload) => {
  if (Array.isArray(payload)) return payload;
  return payload?.results || payload?.data || [];
};

/** Formats a date for display, e.g. "1 Jan 2027". */
export const formatDate = (dateString) => {
  if (!dateString) return "—";
  return new Date(dateString).toLocaleDateString("en-PK", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

/**
 * Returns true if the event is today or later.
 * Compares YYYY-MM-DD strings to avoid timezone shifts.
 */
export const isUpcoming = (eventDate) => eventDate >= today();

/** Whole days from today until the event (0 means today). */
export const getDaysRemaining = (eventDate) =>
  Math.round((new Date(eventDate) - new Date(today())) / 86400000);

/** Badge showing the event type. */
export const getTypeBadge = (type) => {
  const config = EVENT_TYPES[type] || EVENT_TYPES.other;
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.color}`}>
      {config.label}
    </span>
  );
};

/** Badge showing whether the event is upcoming or past. */
export const getStatusBadge = (eventDate) => {
  const upcoming = isUpcoming(eventDate);
  const color = upcoming
    ? "bg-blue-100 text-blue-700 border-blue-200"
    : "bg-gray-100 text-gray-700 border-gray-200";
  return (
    <span className={`inline-flex px-2.5 py-0.5 rounded-full text-xs font-medium border ${color}`}>
      {upcoming ? "Upcoming" : "Past"}
    </span>
  );
};