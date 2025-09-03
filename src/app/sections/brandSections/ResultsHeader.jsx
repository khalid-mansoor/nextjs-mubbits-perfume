"use client";
import { Award } from "lucide-react";

const ResultsHeader = ({ selectedCategory, categories, filteredBrands }) => {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">
          {selectedCategory === "all"
            ? "All Brands"
            : categories.find((c) => c.value === selectedCategory)?.label}
        </h2>
        <p className="text-gray-600 mt-1">
          {filteredBrands.length} brand{filteredBrands.length !== 1 ? "s" : ""}{" "}
          found
        </p>
      </div>

      <div className="flex items-center space-x-2 text-sm text-gray-600">
        <Award className="w-4 h-4 text-rose-600" />
        <span>Curated Excellence</span>
      </div>
    </div>
  );
};

export default ResultsHeader;
