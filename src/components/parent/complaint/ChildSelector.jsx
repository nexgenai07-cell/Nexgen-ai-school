/**
 * Child selector view.
 */

import { ChevronDown } from "lucide-react";

// ─── Child Selector Component

/**
 * Renders the child selector component.
 */
const ChildSelector = ({ onSelect, selectedChild, children, loading }) => {
  if (loading) {
    return (
      <div className="relative">
        <div className="w-full sm:w-48 px-4 py-2.5 bg-gray-100 border border-gray-200 rounded-xl animate-pulse h-[42px]" />
      </div>
    );
  }

  if (!children || children.length === 0) {
    return (
      <div className="text-sm text-gray-400 bg-gray-50 px-4 py-2.5 rounded-xl border border-gray-200">
        No children linked
      </div>
    );
  }

  return (
    <div className="relative flex-1 sm:flex-none sm:w-48">
      <select
        value={selectedChild || ""}
        onChange={(e) => onSelect(e.target.value ? parseInt(e.target.value) : null)}
        className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl appearance-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all text-sm pr-10"
      >
        <option value="">All Children</option>
        {children.map((child) => (
          <option key={child.id} value={child.student || child.id}>
            {child.student_name || child.name || `Child ${child.id}`}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
    </div>
  );
};

export default ChildSelector;
