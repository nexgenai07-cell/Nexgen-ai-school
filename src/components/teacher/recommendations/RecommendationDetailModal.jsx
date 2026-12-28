/**
 * Recommendation detail modal view.
 */

import { motion } from "framer-motion";
import { Lightbulb, AlertCircle, CheckCircle, X, User, FileText, Play } from "lucide-react";
import { formatDateTime, getPriorityFromType, getTypeLabel, getStatus, getPriorityBadge, getStatusBadge, getTypeBadge } from "./utils";

// ─── Recommendation Detail Modal

/**
 * Renders the recommendation detail modal component.
 */
const RecommendationDetailModal = ({ isOpen, recommendation, onClose, onStatusUpdate, loading }) => {
  if (!isOpen || !recommendation) return null;

  const status = getStatus(recommendation.status || 'pending');
  const studentName = recommendation.student_name || 'Unknown Student';
  const type = recommendation.type || 'general';
  const priority = getPriorityFromType(type);

  /**
   * Event handler for status change.
   */
  const handleStatusChange = (newStatus) => {
    if (newStatus !== status) {
      onStatusUpdate(recommendation.id, newStatus);
    }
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
        <div className="sticky top-0 bg-gradient-to-r from-amber-600 to-orange-600 rounded-t-xl sm:rounded-t-2xl px-4 sm:px-6 py-4 sm:py-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Lightbulb className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Recommendation Details</p>
                <h3 className="text-base sm:text-lg font-bold line-clamp-1">
                  {getTypeLabel(type)}
                </h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {getStatusBadge(status)}
            {getPriorityBadge(priority)}
            {getTypeBadge(type)}
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <User className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Student</p>
                <p className="text-sm font-medium text-gray-800">{studentName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <FileText className="w-4 h-4 text-gray-400 mt-0.5" />
              <div>
                <p className="text-xs text-gray-500">Recommendation</p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {recommendation.content || 'No content provided'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">Created</p>
                <p className="text-sm font-medium text-gray-800 mt-1">
                  {formatDateTime(recommendation.created_at)}
                </p>
              </div>
              <div className="bg-gray-50 rounded-xl p-3 text-center">
                <p className="text-xs text-gray-500">Updated</p>
                <p className="text-sm font-medium text-gray-800 mt-1">
                  {formatDateTime(recommendation.updated_at)}
                </p>
              </div>
            </div>
          </div>

          {/* Status Update*/}
          {status !== 'completed' && status !== 'rejected' && (
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-2">Update Status</p>
              <div className="flex flex-wrap gap-2">
                {status === 'pending' && (
                  <button
                    onClick={() => handleStatusChange('accepted')}
                    disabled={loading}
                    className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1 disabled:opacity-50"
                  >
                    <CheckCircle className="w-3 h-3" />
                    Accept
                  </button>
                )}
                {status !== 'in_progress' && status !== 'accepted' && (
                  <button
                    onClick={() => handleStatusChange('in_progress')}
                    disabled={loading}
                    className="px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors flex items-center gap-1 disabled:opacity-50"
                  >
                    <Play className="w-3 h-3" />
                    Start Progress
                  </button>
                )}
                <button
                  onClick={() => handleStatusChange('completed')}
                  disabled={loading}
                  className="px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 rounded-lg hover:bg-emerald-100 transition-colors flex items-center gap-1 disabled:opacity-50"
                >
                  <CheckCircle className="w-3 h-3" />
                  Mark Complete
                </button>
                <button
                  onClick={() => handleStatusChange('rejected')}
                  disabled={loading}
                  className="px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 rounded-lg hover:bg-red-100 transition-colors flex items-center gap-1 disabled:opacity-50"
                >
                  <AlertCircle className="w-3 h-3" />
                  Reject
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="sticky bottom-0 bg-white border-t border-gray-100 px-4 sm:px-6 py-3 sm:py-4">
          <button
            onClick={onClose}
            className="w-full px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default RecommendationDetailModal;
