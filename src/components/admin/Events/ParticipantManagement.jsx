/**
 * Participant management view.
 */

import { Users, UserPlus } from "lucide-react";
import Button from "@/components/ui/Button";

// --- Participant Management Component
const ParticipantManagement = ({ events, selectedEvent, setSelectedEvent, participants, onViewParticipants, onAddParticipant }) => {
  const eventParticipants = selectedEvent ? participants[selectedEvent.id] || [] : [];
  
  const stats = {
    judges: eventParticipants.filter(p => p.role === 'Judge').length,
    registered: eventParticipants.filter(p => p.role === 'Participant').length,
    volunteers: eventParticipants.filter(p => p.role === 'Volunteer').length,
  };

  return (
    <div className="bg-white rounded-xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] border border-gray-100 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Users size={18} className="text-blue-600" />
        <h3 className="text-base font-semibold text-gray-800">Participant Management</h3>
      </div>

      <div className="grid grid-cols-3 gap-3">
        <div className="text-center p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-2xl font-bold text-blue-700">{stats.judges}</p>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider">Judges</p>
        </div>
        <div className="text-center p-4 bg-emerald-50 rounded-xl border border-emerald-200">
          <p className="text-2xl font-bold text-emerald-700">{stats.registered}</p>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider">Participants</p>
        </div>
        <div className="text-center p-4 bg-purple-50 rounded-xl border border-purple-200">
          <p className="text-2xl font-bold text-purple-700">{stats.volunteers}</p>
          <p className="text-[10px] text-gray-500 uppercase tracking-wider">Volunteers</p>
        </div>
      </div>

      <div className="mt-4 flex flex-col sm:flex-row items-center gap-2">
        <label className="text-xs text-gray-500">Event:</label>
        <select
          value={selectedEvent?.id || ''}
          onChange={(e) => {
            const event = events.find(ev => ev.id === Number(e.target.value));
            setSelectedEvent(event || null);
          }}
          className="flex-1 w-full px-3.5 py-2 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        >
          <option value="">Select event...</option>
          {events.map(e => (
            <option key={e.id} value={e.id}>{e.name || e.event_name}</option>
          ))}
        </select>
      </div>

      <p className="text-xs text-gray-500 mt-2">
        {selectedEvent
          ? `${eventParticipants.length} participants registered`
          : 'Select an event to manage participants'}
      </p>

      <div className="flex gap-2 mt-3">
        <Button variant="outline" fullWidth onClick={onViewParticipants} disabled={!selectedEvent}>
          <Users size={14} className="mr-2" />
          View
        </Button>
        <Button variant="primary" fullWidth onClick={onAddParticipant} disabled={!selectedEvent}>
          <UserPlus size={14} className="mr-2" />
          Add
        </Button>
      </div>
    </div>
  );
};

export default ParticipantManagement;
