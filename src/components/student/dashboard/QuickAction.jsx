/**
 * Quick action view.
 */

import { motion } from "framer-motion";

// ─── Quick Action

/**
 * Renders the quick action component.
 */
function QuickAction({ icon: Icon, label, color = "indigo", onClick }) {
  const colors = {
    indigo: "hover:bg-indigo-50 text-indigo-600",
    emerald: "hover:bg-emerald-50 text-emerald-600",
    amber: "hover:bg-amber-50 text-amber-600",
    rose: "hover:bg-rose-50 text-rose-600",
    blue: "hover:bg-blue-50 text-blue-600",
    purple: "hover:bg-purple-50 text-purple-600",
    cyan: "hover:bg-cyan-50 text-cyan-600",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex items-center gap-3 p-3 rounded-xl bg-gray-50 ${colors[color]} transition-all text-left w-full`}
    >
      <Icon className="h-5 w-5" />
      <span className="text-sm font-medium">{label}</span>
    </motion.button>
  );
}

export default QuickAction;
