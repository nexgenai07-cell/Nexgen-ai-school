/**
 * Premium stat card view.
 */

import { motion } from "framer-motion";

// ─── Premium Stat Card

/**
 * Renders the premium stat card component.
 */
function PremiumStatCard({ label, value, subtext, icon: Icon, color, delay }) {
  const colorMap = {
    indigo: { bg: "from-indigo-50 to-indigo-100/30", text: "text-indigo-600", ring: "ring-indigo-400/30" },
    emerald: { bg: "from-emerald-50 to-emerald-100/30", text: "text-emerald-600", ring: "ring-emerald-400/30" },
    amber: { bg: "from-amber-50 to-amber-100/30", text: "text-amber-600", ring: "ring-amber-400/30" },
    rose: { bg: "from-rose-50 to-rose-100/30", text: "text-rose-600", ring: "ring-rose-400/30" },
    blue: { bg: "from-blue-50 to-blue-100/30", text: "text-blue-600", ring: "ring-blue-400/30" },
    purple: { bg: "from-purple-50 to-purple-100/30", text: "text-purple-600", ring: "ring-purple-400/30" },
    cyan: { bg: "from-cyan-50 to-cyan-100/30", text: "text-cyan-600", ring: "ring-cyan-400/30" },
  };

  const c = colorMap[color] || colorMap.indigo;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay || 0, duration: 0.5, ease: "easeOut" }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${c.bg} border border-gray-100/60 p-5 transition-all duration-300 hover:shadow-xl`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">
            {label}
          </p>
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${c.ring} ring-4 ${c.text} transition-all duration-300 group-hover:scale-110 group-hover:rotate-6`}>
            <Icon size={18} strokeWidth={2} className={c.text} />
          </div>
        </div>
        <div className="mt-2">
          <p className="text-2xl font-bold tracking-tight text-gray-900">
            {value}
          </p>
        </div>
        {subtext && (
          <p className="mt-0.5 text-xs font-medium text-gray-500">
            {subtext}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default PremiumStatCard;
