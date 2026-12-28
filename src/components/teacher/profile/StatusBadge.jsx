// ─── Components ─────────────────────────────────────────────────────────

// ─── Status Badge ──────────────────────────────────────────────────────

function StatusBadge({ status }) {
  const styles = {
    active: { bg: "bg-white/20", text: "text-white", dot: "bg-white", label: "Active" },
    inactive: { bg: "bg-white/20", text: "text-white", dot: "bg-gray-400", label: "Inactive" },
    pending: { bg: "bg-white/20", text: "text-white", dot: "bg-yellow-400", label: "Pending" },
    suspended: { bg: "bg-white/20", text: "text-white", dot: "bg-red-400", label: "Suspended" },
  };
  const style = styles[status?.toLowerCase()] || styles.active;
  
  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${style.bg} ${style.text} backdrop-blur-sm`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {style.label}
    </span>
  );
}

export default StatusBadge;
