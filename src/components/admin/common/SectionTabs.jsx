/**
 * Switches between the sections of one admin area.
 */
import { useState } from "react";

function SectionTabs({ sections }) {
  const [active, setActive] = useState(0);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {sections.map((section, index) => (
          <button
            key={section.label}
            type="button"
            onClick={() => setActive(index)}
            aria-pressed={active === index}
            className={`rounded-full px-4 py-2 text-sm font-medium ${
              active === index ? "bg-blue-600 text-white" : "border border-gray-200 bg-white text-gray-700"
            }`}
          >
            {section.label}
          </button>
        ))}
      </div>
      <div key={sections[active].label}>{sections[active].content}</div>
    </div>
  );
}

export default SectionTabs;
