import useQueryParams from "../../hooks/useQueryParams";
import type { ProductTableDisplayProps } from "../../types/productType";
import { useMobile } from "../../hooks/useMobile";
import Pegination from "../Pegination";
import ProductDesktopTable from "./ProductDesktopTable";
import ProductMobileCardList from "./ProductMobileCardList";
import ProductMobileSortControls from "./ProductMobileSortControls";
import {
  ProductEmptyState,
  ProductErrorState,
  ProductLoadingState,
} from "./ProductTableStates";
import ProductTableSummary from "./ProductTableSummary";

const ProductTableDisplay = ({
  products,
  loading,
  error,
  hasActiveFilters,
  total,
  limit,
  offset,
  onPageChange,
  onPageSizeChange,
  isFetching,
}: ProductTableDisplayProps) => {
  const { query, updateSort, clearQuery } = useQueryParams();
  const { isMobile } = useMobile();

  const handleSortChange = (field: string) => {
    const currentSort = query.sort?.[field];
    const newOrder = currentSort === 1 ? -1 : 1;
    updateSort(field, newOrder);
  };

  const getSortIcon = (field: string) => {
    const currentSort = query.sort?.[field];
    if (currentSort === 1) return " ↗️";
    if (currentSort === -1) return " ↙️";
    return " ⬍";
  };

  const effectiveLimit =
    limit && limit > 0 ? limit : Math.max(products.length, 1);
  const totalCount = total ?? products.length;
  const currentPage = Math.floor(offset / effectiveLimit) + 1;
  const hasDisplayedResults = products.length > 0;
  const summaryStart = hasDisplayedResults ? offset + 1 : 0;
  const summaryEnd = hasDisplayedResults
    ? Math.min(offset + products.length, totalCount)
    : 0;
  const shouldShowPagination =
    hasDisplayedResults && totalCount > effectiveLimit;

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <ProductTableSummary
        start={summaryStart}
        end={summaryEnd}
        total={totalCount}
        hasActiveFilters={hasActiveFilters}
        showSortHint={!isMobile && hasDisplayedResults}
        hasResults={hasDisplayedResults}
      />

      {isFetching && !loading && (
        <div className="mb-4 text-xs text-blue-600">Updating results...</div>
      )}

      <ProductMobileSortControls
        isMobile={isMobile}
        hasResults={hasDisplayedResults}
        fields={["name", "price", "brand", "category"]}
        onSortChange={handleSortChange}
        getSortIcon={getSortIcon}
      />

      <ProductLoadingState visible={loading} />
      <ProductErrorState message={error} />
      <ProductEmptyState
        visible={!loading && !error && !hasDisplayedResults}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={clearQuery}
      />

      {!loading &&
        !error &&
        hasDisplayedResults &&
        (isMobile ? (
          <ProductMobileCardList products={products} offset={offset} />
        ) : (
          <ProductDesktopTable
            products={products}
            offset={offset}
            onSortChange={handleSortChange}
            getSortIcon={getSortIcon}
          />
        ))}

      {shouldShowPagination && (
        <div className="mt-6">
          <Pegination
            total={totalCount}
            limit={effectiveLimit}
            offset={offset}
            currentPage={currentPage}
            pageItemsCount={products.length}
            onPageChange={onPageChange}
            onPageSizeChange={onPageSizeChange}
            isFetching={isFetching}
          />
        </div>
      )}
    </div>
  );
};

export default ProductTableDisplay;
