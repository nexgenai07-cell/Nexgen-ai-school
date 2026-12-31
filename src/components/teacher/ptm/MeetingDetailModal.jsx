/**
 * Meeting detail modal view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { meetingSchema } from "@/schemas/teacher.schema";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Handshake, X, Loader2, MapPin, Save } from "lucide-react";
import { formatDate, formatTime } from "./utils";

// ─── Meeting Detail Modal

/**
 * Renders the meeting detail modal component.
 */
const MeetingDetailModal = ({ isOpen, meeting, onClose, onUpdate, loading }) => {
  const [status, setStatus] = useState("");
  const [notes, setNotes] = useState("");
  const [parentFeedback, setParentFeedback] = useState("");
  const [actionPlan, setActionPlan] = useState("");

  useEffect(() => {
    if (meeting) {
      // Try different possible field names
      setStatus(meeting.status || meeting.meeting_status || "scheduled");
      setNotes(meeting.notes || meeting.meeting_notes || "");
      setParentFeedback(meeting.parent_feedback || meeting.feedback || "");
      setActionPlan(meeting.action_plan || meeting.plan || "");
    }
  }, [meeting]);

  const { errors, validate } = useZodValidation(meetingSchema, { notes, parentFeedback, actionPlan }, isOpen);

  if (!isOpen || !meeting) return null;

  // Extract names from nested objects or direct fields
  const studentName = meeting.student?.name || 
                      meeting.student_name || 
                      meeting.user?.name || 
                      meeting.full_name || 
                      "Student";

  const teacherName = meeting.teacher?.name || 
                      meeting.teacher_name || 
                      meeting.user?.name || 
                      "Teacher";


  const meetingDate = meeting.meeting_date || meeting.date || meeting.scheduled_date;
  const startTime = meeting.start_time || meeting.start || meeting.time_from;
  const endTime = meeting.end_time || meeting.end || meeting.time_to;
  const location = meeting.location || meeting.room || meeting.venue || meeting.place;

  /**
   * Event handler for submit.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onUpdate(meeting.id, { 
      status, 
      notes, 
      parent_feedback: parentFeedback, 
      action_plan: actionPlan 
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 20 }}
        className="relative w-full max-w-[95%] sm:max-w-lg bg-white rounded-xl sm:rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="sticky top-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Handshake className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">PTM Meeting Details</p>
                <h3 className="text-base sm:text-lg font-bold">{studentName}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <form noValidate onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Student</p>
              <p className="text-sm font-medium text-gray-800">{studentName}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Teacher</p>
              <p className="text-sm font-medium text-gray-800">{teacherName}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Date</p>
              <p className="text-sm font-medium text-gray-800">{formatDate(meetingDate)}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Time</p>
              <p className="text-sm font-medium text-gray-800">
                {formatTime(startTime)} - {formatTime(endTime)}
              </p>
            </div>
          </div>

          {location && (
            <div className="flex items-start gap-3 bg-gray-50 rounded-xl p-3">
              <MapPin className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Location</p>
                <p className="text-sm text-gray-800">{location}</p>
              </div>
            </div>
          )}

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            >
              <option value="scheduled">Scheduled</option>
              {/* <option value="in_progress">In Progress</option> */}
              <option value="completed">Completed</option>
              {/* <option value="cancelled">Cancelled</option> */}
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              placeholder="Add meeting notes..."
            />
            <FieldError message={errors.notes} />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Parent Feedback</label>
            <textarea
              value={parentFeedback}
              onChange={(e) => setParentFeedback(e.target.value)}
              rows={2}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              placeholder="Parent feedback..."
            />
            <FieldError message={errors.parentFeedback} />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Action Plan</label>
            <textarea
              value={actionPlan}
              onChange={(e) => setActionPlan(e.target.value)}
              rows={2}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              placeholder="Action plan for next steps..."
            />
            <FieldError message={errors.actionPlan} />
          </div>

          <div className="sticky bottom-0 bg-white border-t border-gray-100 -mx-4 sm:-mx-6 px-4 sm:px-6 py-3 sm:py-4 flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg hover:from-indigo-700 hover:to-purple-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Update Meeting
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default MeetingDetailModal;
