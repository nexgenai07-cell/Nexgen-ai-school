/**
 * Compose message modal view.
 */

import FieldError from "@/components/shared/forms/FieldError";
import { useZodValidation } from "@/hooks/useZodValidation";
import { messageSchema } from "@/schemas/teacher.schema";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Send, X, Loader2 } from "lucide-react";

// ─── Compose Message Modal

/**
 * Renders the compose message modal component.
 * Handles three modes: new message, reply and edit.
 */
const ComposeMessageModal = ({ isOpen, replyTo, onClose, onSend, loading, students, editMessage }) => {
  const [formData, setFormData] = useState({
    receiver: "",
    subject: "",
    message: "",
  });

  const isEditing = Boolean(editMessage);

  useEffect(() => {
    // Prefill the form with the existing message when editing.
    if (editMessage) {
      setFormData({
        receiver: editMessage.receiver,
        subject: editMessage.subject || "",
        message: editMessage.message || "",
      });
    } else if (replyTo) {
      //  Use sender_name if available, or fallback
      const senderName = replyTo.sender_name || `User ${replyTo.sender}`;
      setFormData({
        receiver: replyTo.sender || replyTo.sender_id || "",
        subject: `Re: ${replyTo.subject || ""}`,
        message: `\n\n--- Original Message from ${senderName} ---\n${replyTo.message || ""}`,
      });
    } else {
      setFormData({
        receiver: "",
        subject: "",
        message: "",
      });
    }
  }, [replyTo, editMessage]);

  const { errors, validate } = useZodValidation(messageSchema, formData, isOpen);

  if (!isOpen) return null;

  /**
   * Event handler for change.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  /**
   * Event handler for submit.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSend(formData);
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
                <Send className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">
                  {isEditing ? "Edit Message" : replyTo ? "Reply to Message" : "Compose Message"}
                </p>
                <h3 className="text-base sm:text-lg font-bold">
                  {isEditing ? "Edit" : replyTo ? "Reply" : "New Message"}
                </h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <form noValidate onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Recipient *</label>
            {/* The recipient cannot be changed while editing a sent message. */}
            <select
              name="receiver"
              value={formData.receiver}
              onChange={handleChange}
              disabled={isEditing}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent disabled:bg-gray-100"
            >
              <option value="">Select recipient</option>
              {/* The API expects the recipient's user ID, not the student profile ID. */}
              {students.map((s) => (
                <option key={s.id} value={s.user}>{s.user_name || "Unknown"}</option>
              ))}
            </select>
            <FieldError message={errors.receiver} />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Subject *</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              placeholder="Message subject..."
            />
            <FieldError message={errors.subject} />
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-1">Message *</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={6}
              required
              className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              placeholder="Type your message here..."
            />
            <FieldError message={errors.message} />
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
                  {isEditing ? "Updating..." : "Sending..."}
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  {isEditing ? "Update Message" : "Send Message"}
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default ComposeMessageModal;