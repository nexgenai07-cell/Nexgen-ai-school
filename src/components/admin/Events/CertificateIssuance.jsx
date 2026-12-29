/**
 * Certificate issuance view.
 */

import { Award } from "lucide-react";
import Button from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

// --- Certificate Issuance Component
const CertificateIssuance = ({ events, selectedEventId, setSelectedEventId, participants, onGenerate }) => {
  const selectedEvent = events.find(e => e.id === selectedEventId);
  const eventParticipants = selectedEventId ? participants[selectedEventId] || [] : [];

  return (
    <div className="bg-white rounded-xl shadow-[0_1px_4px_rgba(0,0,0,0.06)] border border-gray-100 p-5">
      <div className="flex items-center gap-2 mb-4">
        <Award size={18} className="text-blue-600" />
        <h3 className="text-base font-semibold text-gray-800">Certificate Issuance</h3>
      </div>

      <div className="space-y-4">
        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">
            1. Select Event
          </label>
          <select
            value={selectedEventId || ''}
            onChange={(e) => setSelectedEventId(e.target.value ? Number(e.target.value) : null)}
            className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
          >
            <option value="">Choose event...</option>
            {events.map(e => (
              <option key={e.id} value={e.id}>
                {e.name || e.event_name} ({e.participant_count || e.participants?.length || 0} participants)
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">
            2. Template
          </label>
          <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg border-2 border-blue-500">
            <Award size={16} className="text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Standard Certificate</span>
            <Badge className="bg-blue-100 text-blue-700 text-[10px] ml-auto">Default</Badge>
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider block mb-1">
            3. Live Preview
          </label>
          <div className="bg-gray-50 p-4 rounded-lg border border-dashed border-gray-300 text-center">
            <p className="text-[10px] font-serif uppercase tracking-wider text-gray-500">Certificate of Participation</p>
            <p className="text-xs italic text-gray-500 mt-1">Presented to</p>
            <p className="text-sm font-bold uppercase text-blue-700">[Student Name]</p>
            <p className="text-[10px] text-gray-500 mt-1">For outstanding performance in</p>
            <p className="text-xs font-semibold text-gray-800">{selectedEvent ? selectedEvent.name || selectedEvent.event_name : '[Event Name]'}</p>
          </div>
        </div>

        <Button 
          variant="primary" 
          fullWidth
          onClick={() => selectedEventId && onGenerate(selectedEventId)}
          disabled={!selectedEventId || eventParticipants.length === 0}
          className="flex items-center justify-center gap-2"
        >
          <Award size={14} />
          {selectedEventId
            ? `Generate & Email (${eventParticipants.length} participants)`
            : 'Select an event first'}
        </Button>
      </div>
    </div>
  );
};

export default CertificateIssuance;
