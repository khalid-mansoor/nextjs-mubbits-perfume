"use client";
import { Search } from "lucide-react";

const SearchAndFilters = ({
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
  sortBy,
  setSortBy,
  categories,
}) => {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 mb-12">
      <div className="flex flex-col lg:flex-row gap-6 items-center">
        <div className="relative flex-1 max-w-md">
          <input
            type="text"
            placeholder="Search brands..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
          />
          <Search className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories?.map((category) => (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={`px-4 py-2 rounded-xl font-medium transition-all duration-200 ${
                selectedCategory === category.value
                  ? "bg-rose-600 text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-rose-100 hover:text-rose-600"
              }`}
            >
              {category.label} ({category.count})
            </button>
          ))}
        </div>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
        >
          <option value="popularity">Most Popular</option>
          <option value="alphabetical">A-Z</option>
          <option value="rating">Highest Rated</option>
          <option value="newest">Newest</option>
          <option value="oldest">Heritage First</option>
        </select>
      </div>
    </div>
  );
};

export default SearchAndFilters;
