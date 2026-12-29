/**
 * Event drawer view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { eventSchema } from "@/schemas/admin-forms.schema";
import { useState, useEffect } from "react";
import { X, RefreshCw, CheckCircle } from "lucide-react";
import Button from "@/components/ui/Button";

// --- Event Drawer
const EventDrawer = ({ isOpen, onClose, mode, formData, setFormData, onSave, loading }) => {
  const { errors, validate } = useZodValidation(eventSchema, formData, isOpen);

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    if (isOpen && formData.event_date) {
      const dt = new Date(formData.event_date);
      if (!isNaN(dt)) {
        const year = dt.getFullYear();
        const month = String(dt.getMonth() + 1).padStart(2, '0');
        const day = String(dt.getDate()).padStart(2, '0');
        setDate(`${year}-${month}-${day}`);
        const hours = String(dt.getHours()).padStart(2, '0');
        const minutes = String(dt.getMinutes()).padStart(2, '0');
        setTime(`${hours}:${minutes}`);
      }
    }
  }, [isOpen, formData.event_date]);

  /**
   * Event handler for date change.
   */
  const handleDateChange = (e) => {
    const newDate = e.target.value;
    setDate(newDate);
    if (newDate) {
      const timeToUse = time || '09:00';
      const dateObj = new Date(`${newDate}T${timeToUse}:00`);
      if (!isNaN(dateObj)) {
        setFormData({ ...formData, event_date: dateObj.toISOString() });
      }
    } else {
      setFormData({ ...formData, event_date: '' });
    }
  };

  /**
   * Event handler for time change.
   */
  const handleTimeChange = (e) => {
    const newTime = e.target.value;
    setTime(newTime);
    if (date && newTime) {
      const dateObj = new Date(`${date}T${newTime}:00`);
      if (!isNaN(dateObj)) {
        setFormData({ ...formData, event_date: dateObj.toISOString() });
      }
    }
  };

  if (!isOpen) return null;


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-lg">
            {mode === 'add' ? 'Create New Event' : 'Edit Event'}
          </h3>
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors" type="button">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Event Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name || ''}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Annual Science Symposium"
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
<FieldError message={errors.name} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Event Type
            </label>
            <select
              value={formData.event_type || 'general'}
              onChange={(e) => setFormData({ ...formData, event_type: e.target.value })}
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            >
              <option value="general">General</option>
              <option value="sports">Sports</option>
              <option value="academic">Academic</option>
              <option value="cultural">Cultural</option>
              <option value="workshop">Workshop</option>
              <option value="seminar">Seminar</option>
            </select>
<FieldError message={errors.event_type} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Date <span className="text-red-500">*</span>
              </label>
              <input
                type="date"
                value={date}
                onChange={handleDateChange}
                className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
<FieldError message={errors.event_date} />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
                Time <span className="text-red-500">*</span>
              </label>
              <input
                type="time"
                value={time}
                onChange={handleTimeChange}
                className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Location <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.location || ''}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              placeholder="e.g., Main Auditorium"
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
<FieldError message={errors.location} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Max Participants
            </label>
            <input
              type="number"
              value={formData.max_participants || ''}
              onChange={(e) => setFormData({ ...formData, max_participants: e.target.value })}
              placeholder="e.g., 50"
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
<FieldError message={errors.max_participants} />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Description
            </label>
            <textarea
              rows={3}
              value={formData.description || ''}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Enter event description"
              className="w-full px-3.5 py-2.5 bg-white border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm resize-none"
            />
<FieldError message={errors.description} />
          </div>
        </div>

        <div className="px-6 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-end gap-2 bg-gray-50/50 rounded-b-2xl">
          <Button variant="outline" onClick={onClose} disabled={loading} className="w-full sm:w-auto" type="button">
            Cancel
          </Button>
          <Button variant="primary" onClick={() => validate() && onSave()} disabled={loading} className="w-full sm:w-auto flex items-center gap-2" type="button">
            {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle className="w-4 h-4" />}
            {mode === 'add' ? 'Create' : 'Save'}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EventDrawer;
