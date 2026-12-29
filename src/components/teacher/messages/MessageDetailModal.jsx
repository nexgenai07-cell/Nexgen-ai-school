/**
 * Message detail modal view.
 */

import { confirmDialog } from "@/utils/confirmDialog";
import { motion } from "framer-motion";
import { MessageSquare, Reply, Trash2, MailOpen, Clock, X } from "lucide-react";
import { formatDate, getStatusBadge, getInitials, getRandomColor } from "./utils";

// ─── Message Detail Modal

/**
 * Renders the message detail modal component.
 */
const MessageDetailModal = ({ isOpen, message, onClose, onReply, onDelete, onMarkRead, loading, getSenderName, getReceiverName }) => {
  if (!isOpen || !message) return null;

  const isRead = message.is_read === true || message.is_read === 'true';
  
  //  Use smart name resolvers that prioritize sender_name/receiver_name
  const senderName = getSenderName(message);
  const receiverName = getReceiverName(message);

  // Extract message content
  const messageContent = message.message || message.content || message.text || message.body || "No message content";
  const messageDate = message.created_at || message.sent_at || message.timestamp || message.updated_at || null;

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
        <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Message Details</p>
                <h3 className="text-base sm:text-lg font-bold line-clamp-1">{message.subject || "No Subject"}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {getStatusBadge(isRead)}
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">From</p>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold ${getRandomColor(message.sender || 0)}`}>
                    {getInitials(senderName)}
                  </div>
                  <p className="text-sm font-medium text-gray-800 truncate" title={senderName}>
                    {senderName}
                  </p>
                </div>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">To</p>
                <div className="flex items-center justify-center gap-2 mt-1">
                  <div className={`h-6 w-6 rounded-full flex items-center justify-center text-xs font-bold ${getRandomColor(message.receiver || 1)}`}>
                    {getInitials(receiverName)}
                  </div>
                  <p className="text-sm font-medium text-gray-800 truncate" title={receiverName}>
                    {receiverName}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Sent</p>
                <p className="text-sm text-gray-800">{formatDate(messageDate)}</p>
              </div>
            </div>

            <div>
              <p className="text-xs text-gray-500 mb-1">Message</p>
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 text-sm leading-relaxed whitespace-pre-wrap max-h-48 overflow-y-auto">
                {messageContent}
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4 flex flex-wrap gap-2 sm:gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors w-full sm:w-auto order-last sm:order-first"
          >
            Close
          </button>
          {!isRead && (
            <button
              onClick={() => onMarkRead(message.id)}
              disabled={loading}
              className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg hover:from-emerald-700 hover:to-teal-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto disabled:opacity-50"
            >
              <MailOpen className="w-4 h-4" />
              Mark as Read
            </button>
          )}
          <button
            onClick={() => { onReply(message); onClose(); }}
            className="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-colors flex items-center justify-center gap-2 w-full sm:w-auto"
          >
            <Reply className="w-4 h-4" />
            Reply
          </button>
          <button
            onClick={async () => { if (await confirmDialog("Delete this message?")) onDelete(message.id); onClose(); }}
            className="px-4 py-2 text-sm font-medium text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors w-full sm:w-auto"
          >
            <Trash2 className="w-4 h-4 inline mr-1" />
            Delete
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default MessageDetailModal;
