import { EmptyState } from "@/components/shared/ListState";
import { X, Users, UserMinus } from "lucide-react";
import Button from "@/components/ui/Button";

// --- Participant Drawer -------------------------------------------------
const ParticipantDrawer = ({ isOpen, onClose, event, participants, onRemove }) => {
  if (!isOpen || !event) return null;

  const roleColors = {
    Participant: 'bg-emerald-50 text-emerald-700',
    Volunteer: 'bg-purple-50 text-purple-700',
    Judge: 'bg-blue-50 text-blue-700',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-lg flex items-center gap-2">
            <Users className="w-5 h-5 text-blue-600" />
            Participants - {event.name || event.event_name}
          </h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {participants.length === 0 ? (
            <EmptyState icon={Users} title="No participants registered yet" />
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {participants.map((p) => (
                <div key={p.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                  <div>
                    <p className="font-medium text-gray-800">{p.student_name || p.student?.name || "Unknown"}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full ${roleColors[p.role] || roleColors.Participant}`}>
                        {p.role || 'Participant'}
                      </span>
                      {p.position && (
                        <span className="text-[10px] text-gray-500">({p.position})</span>
                      )}
                    </div>
                  </div>
                  <button onClick={() => onRemove(p.id)} className="p-2 rounded-lg hover:bg-red-50 text-red-600 transition-colors" title="Remove Participant">
                    <UserMinus className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex justify-end bg-gray-50/50 rounded-b-2xl">
          <Button variant="outline" onClick={onClose}>Close</Button>
        </div>
      </div>
    </div>
  );
};

export default ParticipantDrawer;
