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
    blue: { bg: "bg-gradient-to-br from-blue-50 to-blue-100/30", text: "text-blue-600", ring: "ring-blue-400/30" },
    emerald: { bg: "bg-gradient-to-br from-emerald-50 to-emerald-100/30", text: "text-emerald-600", ring: "ring-emerald-400/30" },
    amber: { bg: "bg-gradient-to-br from-amber-50 to-amber-100/30", text: "text-amber-600", ring: "ring-amber-400/30" },
    rose: { bg: "bg-gradient-to-br from-rose-50 to-rose-100/30", text: "text-rose-600", ring: "ring-rose-400/30" },
    purple: { bg: "bg-gradient-to-br from-purple-50 to-purple-100/30", text: "text-purple-600", ring: "ring-purple-400/30" },
    teal: { bg: "bg-gradient-to-br from-teal-50 to-teal-100/30", text: "text-teal-600", ring: "ring-teal-400/30" },
  };

  const c = colorMap[color] || colorMap.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: delay || 0, duration: 0.5, type: "spring", stiffness: 100 }}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className={`group relative overflow-hidden rounded-2xl ${c.bg} border border-gray-100 p-4 sm:p-5 transition-all duration-300 hover:shadow-xl`}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-gray-500">
            {label}
          </p>
          <div className={`flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full ring-4 ${c.ring} ${c.text} transition-all duration-300 group-hover:scale-110 group-hover:rotate-12`}>
            <Icon size={17} strokeWidth={2.5} className={c.text} />
          </div>
        </div>
        <div className="mt-3">
          <p className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-gray-900">
            {value}
          </p>
        </div>
        {subtext && (
          <p className="mt-1 text-[10px] sm:text-xs font-medium text-gray-500">
            {subtext}
          </p>
        )}
      </div>
    </motion.div>
  );
}

export default PremiumStatCard;
