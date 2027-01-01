/**
 * Read-only event details modal for teachers.
 */

import { motion } from "framer-motion";
import { Calendar, MapPin, Users, Clock, User, X } from "lucide-react";
import { formatDate, getTypeBadge, getStatusBadge, isUpcoming, getDaysRemaining } from "./utils";

/** Icon, label and value row. */
const DetailRow = ({ icon: Icon, label, children }) => (
  <div className="flex items-start gap-3">
    <Icon className="w-4 h-4 text-gray-400 mt-0.5" />
    <div>
      <p className="text-xs text-gray-500">{label}</p>
      <p className="text-sm text-gray-800">{children}</p>
    </div>
  </div>
);

const EventDetailModal = ({ isOpen, event, registeredCount, onClose }) => {
  if (!isOpen || !event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop: click to close */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-md bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5 text-white">
          <div className="flex items-center gap-3">
            <Calendar className="h-5 w-5" />
            <div>
              <p className="text-xs text-white/80">Event Details</p>
              <h3 className="text-lg font-bold">{event.name}</h3>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {getTypeBadge(event.event_type)}
            {getStatusBadge(event.event_date)}
          </div>

          <DetailRow icon={MapPin} label="Location">
            {event.location || "Location TBD"}
          </DetailRow>
          <DetailRow icon={Clock} label="Date">
            {formatDate(event.event_date)}
            {isUpcoming(event.event_date) && ` (${getDaysRemaining(event.event_date)} days remaining)`}
          </DetailRow>
          {event.max_participants && (
            <DetailRow icon={Users} label="Capacity">
              Max {event.max_participants} participants
            </DetailRow>
          )}
          <DetailRow icon={Users} label="Registered Students">
            {registeredCount}
          </DetailRow>
          {event.organizer_name && (
            <DetailRow icon={User} label="Organized By">
              {event.organizer_name}
            </DetailRow>
          )}

          {event.description && (
            <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 text-sm leading-relaxed">
              {event.description}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 flex justify-end bg-white border-t border-gray-100 px-6 py-4">
          <button onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default EventDetailModal;