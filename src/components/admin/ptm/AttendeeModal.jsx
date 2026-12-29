/**
 * Attendee modal view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { attendeeSchema } from "@/schemas/admin-forms.schema";
import { X, RefreshCw, UserPlus } from "lucide-react";
import Button from "@/components/ui/Button";

/**
 * Renders the attendee modal component.
 */
const AttendeeModal = ({ isOpen, onClose, formData, setFormData, onSave, loading, meetings, parents }) => {
  const { errors, validate } = useZodValidation(attendeeSchema, formData, isOpen);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-lg flex items-center gap-2">
            <UserPlus className="w-5 h-5 text-blue-600" />
            Add PTM Attendee
          </h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Meeting <span className="text-red-500">*</span></label>
            <select
              value={formData.ptm_meeting || ""}
              onChange={(e) => setFormData({ ...formData, ptm_meeting: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              <option value="">Select meeting...</option>
              {meetings.map(m => <option key={m.id} value={m.id}>{m.ptm_name || m.name || `Meeting ${m.id}`}</option>)}
            </select>
<FieldError message={errors.ptm_meeting} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Parent <span className="text-red-500">*</span></label>
            <select
              value={formData.parent || ""}
              onChange={(e) => setFormData({ ...formData, parent: e.target.value })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              <option value="">Select parent...</option>
              {parents.map(p => <option key={p.id} value={p.id}>{p.name || p.full_name}</option>)}
            </select>
<FieldError message={errors.parent} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Attended</label>
            <select
              value={formData.attended ? "true" : "false"}
              onChange={(e) => setFormData({ ...formData, attended: e.target.value === "true" })}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            >
              <option value="true">Yes</option>
              <option value="false">No</option>
            </select>
<FieldError message={errors.attended} />
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex justify-end gap-2 bg-gray-50/50 rounded-b-2xl">
          <Button variant="outline" onClick={onClose} disabled={loading}>Cancel</Button>
          <Button variant="primary" onClick={() => validate() && onSave()} disabled={loading} className="flex items-center gap-2">
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
            Add Attendee
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AttendeeModal;
