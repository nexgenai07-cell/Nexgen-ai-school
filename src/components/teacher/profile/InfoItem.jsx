/**
 * Info item view.
 */

// ─── Info Item

/**
 * Renders the info item component.
 */
function InfoItem({ label, value, icon: Icon, isEditing, name, onChange, type = "text", placeholder }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between py-3 border-b border-gray-50 last:border-0 gap-2 sm:gap-4">
      <div className="flex items-center gap-3">
        <div className="p-1.5 rounded-lg bg-gray-50 text-gray-400">
          <Icon className="h-4 w-4" />
        </div>
        <span className="text-sm text-gray-500">{label}</span>
      </div>
      {isEditing ? (
        <input
          type={type}
          name={name}
          value={value || ""}
          onChange={onChange}
          placeholder={placeholder || `Enter ${label.toLowerCase()}`}
          className="flex-1 max-w-xs px-3 py-1.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm"
        />
      ) : (
        <span className="text-sm font-medium text-gray-900 text-right sm:text-left">{value || "—"}</span>
      )}
    </div>
  );
}

export default InfoItem;
