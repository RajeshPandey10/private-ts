import Loader from "../Loader";

interface LoadingStateProps {
  visible: boolean;
}

export const ProductLoadingState = ({ visible }: LoadingStateProps) => {
  if (!visible) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <Loader />
      <span className="mt-2 text-sm text-gray-500">Loading products...</span>
    </div>
  );
};

interface ErrorStateProps {
  message: string | null;
}

export const ProductErrorState = ({ message }: ErrorStateProps) => {
  if (!message) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <svg
        className="w-12 h-12 text-red-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
      <div className="mt-2 text-sm text-red-600 font-medium">
        Error loading products
      </div>
      <div className="mt-1 text-xs text-gray-500">{message}</div>
    </div>
  );
};

interface EmptyStateProps {
  visible: boolean;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

export const ProductEmptyState = ({
  visible,
  hasActiveFilters,
  onClearFilters,
}: EmptyStateProps) => {
  if (!visible) {
    return null;
  }

  return (
    <div className="flex flex-col items-center justify-center py-12">
      <svg
        className="w-12 h-12 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
        />
      </svg>
      <div className="mt-2 text-sm font-medium text-gray-900">
        No products found
      </div>
      <div className="mt-1 text-xs text-gray-500">
        {hasActiveFilters
          ? "Try adjusting your filters to see more results"
          : "No products available at the moment"}
      </div>
      {hasActiveFilters && (
        <button
          onClick={onClearFilters}
          className="mt-3 inline-flex items-center px-3 py-2 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Clear all filters
        </button>
      )}
    </div>
  );
};
