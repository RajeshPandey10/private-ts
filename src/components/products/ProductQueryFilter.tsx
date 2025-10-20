import { useState } from "react";
import useQueryParams from "../../hooks/useQueryParams";
import { useMobile } from "../../hooks/useMobile";

interface ProductQueryFilterProps {
  categories: string[];
  brands: string[];
  hasActiveFilters: boolean;
  hasActiveSort: boolean;
}

const ProductQueryFilter = ({
  categories,
  brands,
  hasActiveFilters,
  hasActiveSort,
}: ProductQueryFilterProps) => {
  const { query, updateFilter, clearQuery } = useQueryParams();
  const { isMobile } = useMobile();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const toggleFilter = () => setIsFilterOpen(!isFilterOpen);

  return (
    <div className="border-b border-gray-200 bg-gray-50/50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="space-y-6">
        {/* Filter Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center space-x-3">
            <h3 className="text-lg font-medium text-gray-900">
              Filters & Sorting
            </h3>

            {/* Mobile Filter Toggle */}
            {isMobile && (
              <button
                onClick={toggleFilter}
                className="inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-sm leading-4 font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-200"
              >
                <svg
                  className={`w-4 h-4 mr-2 transition-transform duration-200 ${
                    isFilterOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
                {isFilterOpen ? "Hide Filters" : "Show Filters"}
              </button>
            )}
          </div>

          {(hasActiveFilters || hasActiveSort) && (
            <button
              onClick={clearQuery}
              className="mt-2 sm:mt-0 inline-flex items-center px-3 py-2 border border-red-300 shadow-sm text-sm leading-4 font-medium rounded-md text-red-700 bg-white hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors duration-200"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                />
              </svg>
              Clear All
            </button>
          )}
        </div>

        {/* Filter Grid - Hidden on mobile when collapsed */}
        <div
          className={`transition-all duration-300 ease-in-out ${
            isMobile && !isFilterOpen
              ? "max-h-0 overflow-hidden opacity-0"
              : "max-h-none opacity-100"
          }`}
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {/* Name Search */}
            <div className="lg:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Search Products
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <svg
                    className="h-5 w-5 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </div>
                <input
                  type="text"
                  placeholder="Search by name..."
                  value={query.filters?.name || ""}
                  onChange={(e) => updateFilter("name", e.target.value || null)}
                  className="block w-full pl-10 pr-3 py-2.5 border border-gray-300 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Category
              </label>
              <select
                value={query.filters?.category || ""}
                onChange={(e) =>
                  updateFilter("category", e.target.value || null)
                }
                className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
              >
                <option value="">All Categories</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Brand Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Brand
              </label>
              <select
                value={query.filters?.brand || ""}
                onChange={(e) => updateFilter("brand", e.target.value || null)}
                className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
              >
                <option value="">All Brands</option>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand}
                  </option>
                ))}
              </select>
            </div>

            {/* Price Range */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Min Price ($)
              </label>
              <input
                type="number"
                placeholder="0"
                value={query.filters?.minPrice || ""}
                onChange={(e) =>
                  updateFilter("minPrice", e.target.value || null)
                }
                className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Max Price ($)
              </label>
              <input
                type="number"
                placeholder="∞"
                value={query.filters?.maxPrice || ""}
                onChange={(e) =>
                  updateFilter("maxPrice", e.target.value || null)
                }
                className="block w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors duration-200"
              />
            </div>
          </div>

          {/* Active Filters Display */}
          {(hasActiveFilters || hasActiveSort) && (
            <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-200 mt-4">
              <span className="text-sm font-medium text-gray-700 mr-2">
                Active filters:
              </span>
              {query.filters &&
                Object.entries(query.filters).map(([key, value]) => (
                  <span
                    key={key}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 border border-blue-200"
                  >
                    <span className="capitalize">{key}:</span>
                    <span className="ml-1 font-semibold">{value}</span>
                    <button
                      onClick={() => updateFilter(key, null)}
                      className="ml-2 inline-flex items-center justify-center w-4 h-4 rounded-full text-blue-600 hover:bg-blue-200 hover:text-blue-800 transition-colors duration-150"
                    >
                      ×
                    </button>
                  </span>
                ))}
              {query.sort &&
                Object.entries(query.sort).map(([key, order]) => (
                  <span
                    key={key}
                    className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-200"
                  >
                    Sort: {key} {order === 1 ? "↗️" : "↙️"}
                  </span>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductQueryFilter;
