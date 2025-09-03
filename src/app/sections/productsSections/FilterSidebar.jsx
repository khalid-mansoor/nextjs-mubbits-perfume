"use client";
import { SlidersHorizontal, X } from "lucide-react";
import FilterSection from "./FilterSection";
import { Star } from "lucide-react";

const FiltersSidebar = ({
  isFilterOpen,
  setIsFilterOpen,
  filters,
  setFilters,
  filterOptions,
  expandedSections,
  toggleSection,
}) => {
  const handleFilterChange = (filterType, value, checked) => {
    setFilters((prev) => ({
      ...prev,
      [filterType]: checked
        ? [...prev[filterType], value]
        : prev[filterType].filter((item) => item !== value),
    }));
  };

  return (
    <div
      className={`${
        isFilterOpen ? "block" : "hidden"
      } lg:block w-full lg:w-80 flex-shrink-0`}
    >
      <div className="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900 flex items-center space-x-2">
            <SlidersHorizontal className="w-5 h-5 text-rose-600" />
            <span>Filters</span>
          </h3>
          <button
            onClick={() => setIsFilterOpen(false)}
            className="lg:hidden p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Category */}
        <FilterSection
          title="Category"
          sectionKey="category"
          expandedSections={expandedSections}
          toggleSection={toggleSection}
        >
          {filterOptions.categories.map((category) => (
            <label
              key={category}
              className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <input
                type="checkbox"
                className="rounded border-gray-300 text-rose-600 focus:ring-rose-500"
                onChange={(e) =>
                  handleFilterChange("categories", category, e.target.checked)
                }
              />
              <span className="text-gray-700">{category}</span>
            </label>
          ))}
        </FilterSection>

        {/* Price */}
        <FilterSection
          title="Price Range"
          sectionKey="price"
          expandedSections={expandedSections}
          toggleSection={toggleSection}
        >
          <div className="space-y-4">
            <input
              type="range"
              min="0"
              max="500"
              value={filters.priceRange[1]}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  priceRange: [0, parseInt(e.target.value)],
                }))
              }
              className="w-full h-2 bg-gray-200 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-sm text-gray-600">
              <span>$0</span>
              <span className="font-semibold text-rose-600">
                ${filters.priceRange[1]}
              </span>
            </div>
          </div>
        </FilterSection>

        {/* Brand */}
        <FilterSection
          title="Brand"
          sectionKey="brand"
          expandedSections={expandedSections}
          toggleSection={toggleSection}
        >
          {filterOptions.brands.map((brand) => (
            <label
              key={brand}
              className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <input
                type="checkbox"
                className="rounded border-gray-300 text-rose-600 focus:ring-rose-500"
                onChange={(e) =>
                  handleFilterChange("brands", brand, e.target.checked)
                }
              />
              <span className="text-gray-700">{brand}</span>
            </label>
          ))}
        </FilterSection>

        {/* Notes */}
        <FilterSection
          title="Fragrance Notes"
          sectionKey="notes"
          expandedSections={expandedSections}
          toggleSection={toggleSection}
        >
          <div className="grid grid-cols-2 gap-2">
            {filterOptions.notes.map((note) => (
              <label
                key={note}
                className="flex items-center space-x-2 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors text-sm"
              >
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-rose-600 focus:ring-rose-500"
                  onChange={(e) =>
                    handleFilterChange("notes", note, e.target.checked)
                  }
                />
                <span className="text-gray-700">{note}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        {/* Size */}
        <FilterSection
          title="Size"
          sectionKey="size"
          expandedSections={expandedSections}
          toggleSection={toggleSection}
        >
          {filterOptions.sizes.map((size) => (
            <label
              key={size}
              className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <input
                type="checkbox"
                className="rounded border-gray-300 text-rose-600 focus:ring-rose-500"
                onChange={(e) =>
                  handleFilterChange("size", size, e.target.checked)
                }
              />
              <span className="text-gray-700">{size}</span>
            </label>
          ))}
        </FilterSection>

        {/* Rating */}
        <FilterSection
          title="Minimum Rating"
          sectionKey="rating"
          expandedSections={expandedSections}
          toggleSection={toggleSection}
        >
          {[4, 3, 2, 1].map((rating) => (
            <label
              key={rating}
              className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <input
                type="radio"
                name="rating"
                value={rating}
                className="text-rose-600 focus:ring-rose-500"
                onChange={(e) =>
                  setFilters((prev) => ({
                    ...prev,
                    rating: parseInt(e.target.value),
                  }))
                }
              />
              <div className="flex items-center space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < rating
                        ? "text-yellow-400 fill-current"
                        : "text-gray-300"
                    }`}
                  />
                ))}
                <span className="text-sm text-gray-600 ml-1">& up</span>
              </div>
            </label>
          ))}
        </FilterSection>

        {/* Clear */}
        <button
          onClick={() =>
            setFilters({
              priceRange: [0, 500],
              categories: [],
              brands: [],
              notes: [],
              size: [],
              rating: 0,
            })
          }
          className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-medium transition-colors"
        >
          Clear All Filters
        </button>
      </div>
    </div>
  );
};

export default FiltersSidebar;
