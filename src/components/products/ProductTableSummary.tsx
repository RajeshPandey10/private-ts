interface ProductTableSummaryProps {
  start: number;
  end: number;
  total: number;
  hasActiveFilters: boolean;
  showSortHint: boolean;
  hasResults: boolean;
}

const ProductTableSummary = ({
  start,
  end,
  total,
  hasActiveFilters,
  showSortHint,
  hasResults,
}: ProductTableSummaryProps) => {
  return (
    <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="text-sm text-gray-700">
        {hasResults ? (
          <>
            Showing{" "}
            <span className="font-semibold">{start.toLocaleString()}</span> to{" "}
            <span className="font-semibold">{end.toLocaleString()}</span> of{" "}
            <span className="font-semibold">{total.toLocaleString()}</span>{" "}
            products
            {hasActiveFilters && (
              <span className="ml-1 text-gray-500">(filtered results)</span>
            )}
          </>
        ) : (
          <>
            Showing <span className="font-semibold">0</span> products
          </>
        )}
      </div>
      {showSortHint && (
        <div className="mt-2 sm:mt-0 text-xs text-gray-500">
          Click column headers to sort
        </div>
      )}
    </div>
  );
};

export default ProductTableSummary;
