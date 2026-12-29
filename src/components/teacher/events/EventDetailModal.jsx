/**
 * Event detail modal view.
 */

import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Clock, CheckCircle, User, Plus, Loader2, X } from "lucide-react";
import { formatDateTime, getTypeBadge, getStatusBadge, isUpcoming, getDaysRemaining } from "./utils";

// ─── Event Detail Modal

/**
 * Renders the event detail modal component.
 */
const EventDetailModal = ({ isOpen, event, onClose, onRegister, loading, isRegistered }) => {
  if (!isOpen || !event) return null;

  //  Use API fields: organizer_name (nullable)
  const organizerName = event.organizer_name || event.organizer || null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-md bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Calendar className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Event Details</p>
                <h3 className="text-base sm:text-lg font-bold">{event.name}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {getTypeBadge(event.event_type)}
            {getStatusBadge(event.event_date)}
            {isRegistered && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border bg-emerald-100 text-emerald-700 border-emerald-200">
                <CheckCircle className="w-3 h-3" />
                Registered
              </span>
            )}
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="text-sm text-gray-800">{event.location || "Location TBD"}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Date & Time</p>
                <p className="text-sm text-gray-800">{formatDateTime(event.event_date)}</p>
                {isUpcoming(event.event_date) && (
                  <p className="text-xs text-emerald-600">
                    {getDaysRemaining(event.event_date)} days remaining
                  </p>
                )}
              </div>
            </div>
            {event.max_participants && (
              <div className="flex items-start gap-3">
                <Users className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Capacity</p>
                  <p className="text-sm text-gray-800">Max {event.max_participants} participants</p>
                </div>
              </div>
            )}
            {organizerName && (
              <div className="flex items-start gap-3">
                <User className="w-4 h-4 text-gray-400 mt-0.5" />
                <div>
                  <p className="text-xs text-gray-500">Organized By</p>
                  <p className="text-sm text-gray-800">{organizerName}</p>
                </div>
              </div>
            )}
          </div>

          {event.description && (
            <div>
              <p className="text-xs text-gray-500 mb-1">Description</p>
              <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm leading-relaxed">
                {event.description}
              </div>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto"
          >
            Close
          </button>
          {isUpcoming(event.event_date) && !isRegistered && (
            <button
              onClick={() => onRegister(event.id)}
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Registering...
                </>
              ) : (
                <>
                  <Plus className="w-4 h-4" />
                  Register for Event
                </>
              )}
            </button>
          )}
          {isRegistered && (
            <button className="px-4 py-2 text-sm font-medium text-emerald-700 bg-emerald-50 rounded-lg flex items-center justify-center gap-2 w-full sm:w-auto">
              <CheckCircle className="w-4 h-4" />
              Already Registered
            </button>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default EventDetailModal;
