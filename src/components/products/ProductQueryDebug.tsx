import { useQueryClient } from "@tanstack/react-query";
import { useProductFetch } from "../../hooks/useProductFetch";
import useQueryParams from "../../hooks/useQueryParams";

// Advanced demo component showing React Query actions and concepts
const ProductQueryDebug = () => {
  const queryClient = useQueryClient();
  const { query, updateFilter, updateSort, clearQuery } = useQueryParams();
  const { products, loading, error } = useProductFetch(query);

  // React Query Actions
  const invalidateQueries = () => {
    queryClient.invalidateQueries({ queryKey: ["products"] });
  };

  const refetchQueries = () => {
    queryClient.refetchQueries({ queryKey: ["products"] });
  };

  const clearCache = () => {
    queryClient.removeQueries({ queryKey: ["products"] });
  };

  const prefetchData = () => {
    queryClient.prefetchQuery({
      queryKey: ["products", { sort: { price: -1 } }],
      queryFn: async () => {
        const { getAll } = await import("../../api/products");
        const response = await getAll({ sort: { price: -1 } });
        return response.data;
      },
    });
  };

  // Quick filter actions
  const quickActions = [
    {
      label: "Electronics Only",
      action: () => updateFilter("category", "Electronics"),
      icon: "💻",
      color: "bg-purple-100 text-purple-700 hover:bg-purple-200",
    },
    {
      label: "Sort by Price ↓",
      action: () => updateSort("price", -1),
      icon: "💰",
      color: "bg-green-100 text-green-700 hover:bg-green-200",
    },
    {
      label: "Sort by Name ↑",
      action: () => updateSort("name", 1),
      icon: "📝",
      color: "bg-blue-100 text-blue-700 hover:bg-blue-200",
    },
    {
      label: "Expensive Items (>$100)",
      action: () => updateFilter("minPrice", "100"),
      icon: "💎",
      color: "bg-yellow-100 text-yellow-700 hover:bg-yellow-200",
    },
  ];

  const queryActions = [
    {
      name: "Invalidate Cache",
      action: invalidateQueries,
      icon: "🔄",
      description: "Marks cache as stale, triggers background refetch",
      color: "bg-blue-600 hover:bg-blue-700 focus:ring-blue-500",
    },
    {
      name: "Refetch Data",
      action: refetchQueries,
      icon: "🔃",
      description: "Force refetch data immediately",
      color: "bg-green-600 hover:bg-green-700 focus:ring-green-500",
    },
    {
      name: "Clear Cache",
      action: clearCache,
      icon: "🗑️",
      description: "Remove all cached data",
      color: "bg-red-600 hover:bg-red-700 focus:ring-red-500",
    },
    {
      name: "Prefetch Price Sort",
      action: prefetchData,
      icon: "⚡",
      description: "Load data in background for instant access",
      color: "bg-purple-600 hover:bg-purple-700 focus:ring-purple-500",
    },
  ];

  return (
    <div className="bg-white overflow-hidden shadow-lg rounded-lg border border-gray-200">
      {/* Header */}
      <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <span className="text-blue-600 font-bold">🚀</span>
            </div>
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              React Query Advanced Demo
            </h2>
            <p className="text-sm text-gray-600">
              Explore powerful data fetching capabilities and real-time cache
              management
            </p>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Query State Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <span className="text-lg">📊</span>
              <h3 className="text-lg font-semibold text-gray-900">
                Current Query State
              </h3>
            </div>

            <div className="bg-gray-50 rounded-lg p-5 border border-gray-200">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    Status:
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      loading
                        ? "bg-yellow-100 text-yellow-800"
                        : error
                        ? "bg-red-100 text-red-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {loading ? "🔄 Loading" : error ? "❌ Error" : "✅ Success"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    Products Found:
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    {products.length}
                  </span>
                </div>

                <div className="space-y-2">
                  <span className="text-sm font-medium text-gray-700">
                    Query Key:
                  </span>
                  <div className="bg-white p-2 rounded border text-xs font-mono text-gray-600 overflow-x-auto">
                    {JSON.stringify(["products", query], null, 2)}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    Active Filters:
                  </span>
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {query.filters ? Object.keys(query.filters).length : 0}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-700">
                    Sort:
                  </span>
                  <span className="text-sm text-gray-600">
                    {query.sort
                      ? Object.entries(query.sort)[0]?.join(": ")
                      : "None"}
                  </span>
                </div>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center space-x-2">
                  <span className="text-red-400">❌</span>
                  <span className="text-sm font-medium text-red-800">
                    Error occurred:
                  </span>
                </div>
                <p className="mt-1 text-sm text-red-700">{error}</p>
              </div>
            )}
          </div>

          {/* React Query Actions */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <span className="text-lg">⚡</span>
              <h3 className="text-lg font-semibold text-gray-900">
                React Query Actions
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-3">
              {queryActions.map((action, index) => (
                <button
                  key={index}
                  onClick={action.action}
                  className={`group relative w-full text-left p-4 text-white rounded-lg transition-all duration-200 ${action.color} focus:outline-none focus:ring-2 focus:ring-offset-2`}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{action.icon}</span>
                    <div className="flex-1">
                      <div className="text-sm font-medium">{action.name}</div>
                      <div className="text-xs opacity-90 mt-1">
                        {action.description}
                      </div>
                    </div>
                    <svg
                      className="w-4 h-4 opacity-60 group-hover:opacity-100 transition-opacity"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Quick Filter Actions */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="flex items-center space-x-2 mb-4">
            <span className="text-lg">🎯</span>
            <h3 className="text-lg font-semibold text-gray-900">
              Quick Filter Actions
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
            {quickActions.map((action, index) => (
              <button
                key={index}
                onClick={action.action}
                className={`group relative p-3 rounded-lg transition-all duration-200 ${action.color} focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500`}
              >
                <div className="text-center">
                  <div className="text-lg mb-1">{action.icon}</div>
                  <div className="text-xs font-medium">{action.label}</div>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={clearQuery}
            className="w-full sm:w-auto px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-colors duration-200 text-sm font-medium"
          >
            🧹 Clear All Filters
          </button>
        </div>

        {/* Real-time Cache Info */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <div className="bg-gradient-to-r from-amber-50 to-yellow-50 border border-amber-200 rounded-lg p-5">
            <div className="flex items-center space-x-2 mb-3">
              <span className="text-lg">🔍</span>
              <h4 className="font-semibold text-amber-800">
                Watch DevTools to see:
              </h4>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <ul className="text-sm text-amber-700 space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span>
                    Different query keys creating separate cache entries
                  </span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span>Background refetches when data goes stale</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span>Cache hits vs network requests</span>
                </li>
              </ul>
              <ul className="text-sm text-amber-700 space-y-2">
                <li className="flex items-start space-x-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span>Query lifecycle: fresh → stale → fetching → fresh</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-amber-500 mt-0.5">•</span>
                  <span>URL persistence working across page reloads</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductQueryDebug;
