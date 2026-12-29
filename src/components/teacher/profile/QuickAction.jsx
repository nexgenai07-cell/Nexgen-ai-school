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
    indigo: "bg-indigo-50 text-indigo-600 hover:bg-indigo-100",
    emerald: "bg-emerald-50 text-emerald-600 hover:bg-emerald-100",
    amber: "bg-amber-50 text-amber-600 hover:bg-amber-100",
    rose: "bg-rose-50 text-rose-600 hover:bg-rose-100",
    blue: "bg-blue-50 text-blue-600 hover:bg-blue-100",
    purple: "bg-purple-50 text-purple-600 hover:bg-purple-100",
    gray: "bg-gray-50 text-gray-600 hover:bg-gray-100",
    teal: "bg-teal-50 text-teal-600 hover:bg-teal-100",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={`flex flex-col items-center justify-center p-4 rounded-xl ${colors[color]} transition-all`}
    >
      <Icon className="h-5 w-5" />
      <span className="text-xs font-medium mt-2">{label}</span>
    </motion.button>
  );
}

export default QuickAction;
