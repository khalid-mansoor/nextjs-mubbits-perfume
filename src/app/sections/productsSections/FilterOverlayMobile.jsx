"use client";
import { X } from "lucide-react";

const FilterOverlayMobile = ({ setIsFilterOpen }) => {
  return (
    <div className="lg:hidden fixed inset-0 bg-black/50 z-50">
      <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Filters</h3>
            <button
              onClick={() => setIsFilterOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          {/* Here you can reuse <FiltersSidebar /> content OR duplicate */}
          <p className="text-gray-500">Filters go here...</p>
        </div>
      </div>
    </div>
  );
};

export default FilterOverlayMobile;
