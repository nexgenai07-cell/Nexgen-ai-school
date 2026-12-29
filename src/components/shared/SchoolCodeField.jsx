/**
 * School code input used to choose the school before signing in or registering.
 * Hidden on school subdomains, where the address already identifies the school.
 */
import { useState } from "react";
import { getSelectedTenant, getSubdomainSlug, setSelectedTenant } from "@/lib/tenant";

function SchoolCodeField() {
  const [value, setValue] = useState(getSelectedTenant);

  if (getSubdomainSlug()) return null;

  const handleChange = (event) => {
    const next = event.target.value.replace(/[^a-zA-Z0-9_-]/g, "").toLowerCase();
    setValue(next);
    setSelectedTenant(next);
  };

  return (
    <div className="space-y-1">
      <label htmlFor="school-code" className="text-sm font-medium text-gray-700">
        School code
      </label>
      <input
        id="school-code"
        type="text"
        value={value}
        onChange={handleChange}
        onBlur={() => setValue(getSelectedTenant())}
        autoCapitalize="none"
        autoComplete="organization"
        spellCheck={false}
        placeholder="your-school"
        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
    </div>
  );
}

export default SchoolCodeField;
