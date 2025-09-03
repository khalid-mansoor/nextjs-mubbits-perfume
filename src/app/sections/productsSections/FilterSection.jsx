"use client";
import { ChevronDown } from "lucide-react";

const FilterSection = ({
  title,
  children,
  sectionKey,
  expandedSections,
  toggleSection,
}) => {
  return (
    <div className="border-b border-gray-200 pb-4 mb-4">
      <button
        onClick={() => toggleSection(sectionKey)}
        className="flex items-center justify-between w-full text-left font-semibold text-gray-900 hover:text-rose-600 transition-colors"
      >
        <span>{title}</span>
        <ChevronDown
          className={`w-4 h-4 transition-transform ${
            expandedSections[sectionKey] ? "rotate-180" : ""
          }`}
        />
      </button>
      {expandedSections[sectionKey] && (
        <div className="mt-4 space-y-3">{children}</div>
      )}
    </div>
  );
};

export default FilterSection;
