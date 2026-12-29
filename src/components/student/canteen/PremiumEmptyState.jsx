/**
 * Premium empty state view.
 */

import { motion } from "framer-motion";

// ─── Empty State

/**
 * Renders the premium empty state component.
 */
function PremiumEmptyState({ icon: Icon, title, description, action }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-sm p-12 sm:p-16 text-center border border-gray-100"
    >
      <div className="relative mx-auto h-24 w-24">
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-50 to-blue-100/30 animate-pulse" />
        <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white shadow-xl">
          <Icon size={40} className="text-blue-600" strokeWidth={1.5} />
        </div>
      </div>
      <h3 className="mt-6 text-xl font-semibold text-gray-900">
        {title}
      </h3>
      <p className="mx-auto mt-2 max-w-sm text-sm text-gray-500 leading-relaxed">
        {description}
      </p>
      {action && (
        <button
          onClick={action.onClick}
          className="mt-6 px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl hover:shadow-lg transition-all hover:scale-105"
        >
          {action.label}
        </button>
      )}
    </motion.div>
  );
}

export default PremiumEmptyState;
