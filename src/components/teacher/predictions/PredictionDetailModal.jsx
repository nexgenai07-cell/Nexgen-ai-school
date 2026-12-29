/**
 * Prediction detail modal view.
 */

import { styleRef } from "@/utils/styleRef";
import { motion } from "framer-motion";
import { X, Brain } from "lucide-react";
import { formatDate, getRiskLevel, getPerformancePercentage, getPredictionDisplay, getRiskBadge, getPerformanceColor, getPredictionTypeBadge } from "./utils";

// ─── Prediction Detail Modal

/**
 * Renders the prediction detail modal component.
 */
const PredictionDetailModal = ({ isOpen, prediction, onClose }) => {
  if (!isOpen || !prediction) return null;

  const riskLevel = getRiskLevel(prediction);
  const performance = getPerformancePercentage(prediction);
  const displayValue = getPredictionDisplay(prediction);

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
                <Brain className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-xs text-white/80">Prediction Details</p>
                <h3 className="text-base sm:text-lg font-bold">{prediction.student_name || "Student"}</h3>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 transition-colors">
              <X className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-4">
          {/* Prediction Summary*/}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Type</p>
              <div className="mt-1">{getPredictionTypeBadge(prediction.prediction_type)}</div>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Risk Level</p>
              <div className="mt-1">{getRiskBadge(riskLevel)}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Prediction</p>
              <p className="text-sm font-bold text-gray-800 mt-1">{displayValue}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Risk Score</p>
              <p className="text-sm font-bold text-gray-800 mt-1">{prediction.risk_score || '—'}</p>
            </div>
          </div>

          <div className="bg-gray-50 rounded-xl p-3 text-center">
            <p className="text-xs text-gray-500">Performance</p>
            <p className={`text-lg font-bold ${getPerformanceColor(performance)}`}>
              {performance}%
            </p>
            <div className="w-full bg-gray-200 rounded-full h-2 mt-1">
              <div
                className={`h-2 rounded-full ${performance >= 80 ? 'bg-emerald-500' : performance >= 60 ? 'bg-amber-500' : 'bg-red-500'}`}
                ref={styleRef({ width: `${performance}%` })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Prediction Date</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{formatDate(prediction.prediction_date)}</p>
            </div>
            <div className="bg-gray-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Created</p>
              <p className="text-sm font-medium text-gray-800 mt-1">{formatDate(prediction.created_at)}</p>
            </div>
          </div>

          {prediction.details && (
            <div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-1">Details</p>
              <div className="bg-gray-50 rounded-xl p-3 text-sm text-gray-600">
                {prediction.details}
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

export default PredictionDetailModal;
