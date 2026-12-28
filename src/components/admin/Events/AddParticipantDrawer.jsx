import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { participantSchema } from "@/schemas/admin-forms.schema";
import { X, RefreshCw, UserPlus } from "lucide-react";
import Button from "@/components/ui/Button";

// --- Add Participant Drawer --------------------------------------------
const AddParticipantDrawer = ({ isOpen, onClose, event, students, formData, setFormData, onSave, loading }) => {
  const { errors, validate } = useZodValidation(participantSchema, formData, isOpen);

  if (!isOpen || !event) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-lg flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-blue-600" />
            Add Participant - {event.name || event.event_name}
          </h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Student <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.student_id || ''}
              onChange={(e) => setFormData({ ...formData, student_id: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="">Select a student...</option>
              {students.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name || s.full_name || `Student ${s.id}`}
                </option>
              ))}
            </select>
<FieldError message={errors.student_id} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Role <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.role || 'Participant'}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="Participant">Participant</option>
              <option value="Judge">Judge</option>
              <option value="Volunteer">Volunteer</option>
            </select>
<FieldError message={errors.role} />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Position
            </label>
            <select
              value={formData.position || ''}
              onChange={(e) => setFormData({ ...formData, position: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="">Select position...</option>
              <option value="1st Place">1st Place</option>
              <option value="2nd Place">2nd Place</option>
              <option value="3rd Place">3rd Place</option>
              <option value="Winner">Winner</option>
              <option value="Participant">Participant</option>
              <option value="Organizer">Organizer</option>
            </select>
<FieldError message={errors.position} />
          </div>
          <div className="bg-gray-50 p-3 rounded-lg">
            <p className="text-xs text-gray-500">
              <span className="font-medium">Event:</span> {event.name || event.event_name}
            </p>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-end gap-2 bg-gray-50/50 rounded-b-2xl">
          <Button variant="outline" onClick={onClose} disabled={loading} className="w-full sm:w-auto">
            Cancel
          </Button>
          <Button variant="primary" onClick={() => validate() && onSave()} disabled={loading} className="w-full sm:w-auto flex items-center gap-2">
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
            Add Participant
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AddParticipantDrawer;
