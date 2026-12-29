/**
 * View message modal view.
 */

import { X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { formatDateTime } from "./utils";

/**
 * Renders the view message modal component.
 */
const ViewMessageModal = ({ isOpen, onClose, message }) => {
  if (!isOpen || !message) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} aria-hidden="true" />
      <div className="relative w-full max-w-lg bg-white rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 sticky top-0 bg-white rounded-t-2xl">
          <h3 className="font-semibold text-gray-800 text-base sm:text-lg">Message Details</h3>
          <button onClick={onClose} className="p-1.5 sm:p-2 rounded-lg hover:bg-gray-100 text-gray-400 transition-colors">
            <X className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-500">Subject</p>
              <p className="font-medium text-gray-800 mt-1 break-words">{message.subject || "—"}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Status</p>
              <div className="mt-1">
                <Badge className={message.is_read ? "bg-emerald-50 text-emerald-700 border-emerald-200" : "bg-amber-50 text-amber-700 border-amber-200"}>
                  {message.is_read ? "Read" : "Unread"}
                </Badge>
              </div>
            </div>
            <div>
              <p className="text-xs text-gray-500">Sender</p>
              <p className="font-medium text-gray-800 mt-1 break-words">{message.sender || "—"}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Receiver</p>
              <p className="font-medium text-gray-800 mt-1 break-words">{message.receiver || "—"}</p>
            </div>
            <div className="col-span-1 sm:col-span-2">
              <p className="text-xs text-gray-500">Sent</p>
              <p className="font-medium text-gray-800 mt-1 break-words">{formatDateTime(message.created_at)}</p>
            </div>
            <div className="col-span-1 sm:col-span-2">
              <p className="text-xs text-gray-500">Message</p>
              <div className="text-gray-700 whitespace-pre-wrap mt-1 bg-gray-50 p-4 rounded-xl border border-gray-100 break-words">
                {message.message || "—"}
              </div>
            </div>
          </div>
        </div>

        <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-100 flex justify-end bg-gray-50/50 rounded-b-2xl">
          <button onClick={onClose} className="w-full sm:w-auto px-4 py-2 sm:py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-all">Close</button>
        </div>
      </div>
    </div>
  );
};

export default ViewMessageModal;
