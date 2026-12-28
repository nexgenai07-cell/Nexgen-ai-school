/**
 * Empty state view.
 */

import { motion } from "framer-motion";

// ─── Empty State

/**
 * Renders the empty state component.
 */
const EmptyState = ({ icon: Icon, title, description, action }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-xl border border-gray-100 p-12 text-center"
  >
    <div className="flex flex-col items-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gray-50 border border-gray-200">
        <Icon size={28} className="text-gray-300" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-gray-800">{title}</h3>
      <p className="mt-1.5 text-sm text-gray-500 max-w-sm">{description}</p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-4 px-5 py-2 text-sm font-medium text-purple-600 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors"
        >
          {action.label}
        </button>
      )}
    </div>
  </motion.div>
);

export default EmptyState;
