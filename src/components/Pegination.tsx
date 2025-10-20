import { useMemo } from "react";

type PageElement = number | "ellipsis";

interface PeginationProps {
  total: number;
  limit: number;
  offset: number;
  currentPage: number;
  pageItemsCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (limit: number) => void;
  isFetching?: boolean;
  pageSizeOptions?: number[];
}

const DEFAULT_PAGE_OPTIONS = [10, 25, 50, 100];

const Pegination = ({
  total,
  limit,
  offset,
  currentPage,
  pageItemsCount,
  onPageChange,
  onPageSizeChange,
  isFetching = false,
  pageSizeOptions,
}: PeginationProps) => {
  const safeLimit = limit > 0 ? limit : 1;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const activePage = Math.min(Math.max(1, currentPage), totalPages);
  const options = useMemo(() => {
    const base = pageSizeOptions ?? DEFAULT_PAGE_OPTIONS;
    return base.includes(safeLimit)
      ? base
      : [...base, safeLimit].sort((a, b) => a - b);
  }, [pageSizeOptions, safeLimit]);

  const start = total === 0 ? 0 : offset + 1;
  const end = total === 0 ? 0 : Math.min(offset + pageItemsCount, total);

  const pageItems = useMemo<PageElement[]>(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, index) => index + 1);
    }

    const pages: PageElement[] = [1];
    const windowStart = Math.max(2, activePage - 1);
    const windowEnd = Math.min(totalPages - 1, activePage + 1);

    if (windowStart > 2) {
      pages.push("ellipsis");
    }

    for (let page = windowStart; page <= windowEnd; page += 1) {
      pages.push(page);
    }

    if (windowEnd < totalPages - 1) {
      pages.push("ellipsis");
    }

    pages.push(totalPages);
    return pages;
  }, [activePage, totalPages]);

  const goToPage = (page: number) => {
    const next = Math.min(Math.max(1, page), totalPages);
    onPageChange(next);
  };

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="text-sm text-gray-600">
        Showing {start.toLocaleString()} to {end.toLocaleString()} of{" "}
        {total.toLocaleString()} results
        {isFetching && (
          <span className="ml-2 text-blue-600">(refreshing...)</span>
        )}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-end">
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <span>Rows per page</span>
          <select
            className="rounded-md border border-gray-300 bg-white px-2 py-1 text-sm focus:border-blue-500 focus:outline-none"
            value={safeLimit}
            onChange={(event) => onPageSizeChange(Number(event.target.value))}
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <nav className="flex items-center gap-1" aria-label="Pagination">
          <button
            type="button"
            className="inline-flex items-center rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={() => goToPage(activePage - 1)}
            disabled={activePage === 1}
            aria-label="Previous page"
          >
            Prev
          </button>

          {pageItems.map((item, index) =>
            item === "ellipsis" ? (
              <span
                key={`ellipsis-${index}`}
                className="px-2 text-sm text-gray-400"
              >
                ...
              </span>
            ) : (
              <button
                type="button"
                key={item}
                onClick={() => goToPage(item)}
                className={`inline-flex items-center rounded-md px-2.5 py-1.5 text-sm font-medium ${
                  item === activePage
                    ? "bg-blue-600 text-white shadow"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
                }`}
                aria-current={item === activePage ? "page" : undefined}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            className="inline-flex items-center rounded-md border border-gray-300 bg-white px-2.5 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-60"
            onClick={() => goToPage(activePage + 1)}
            disabled={activePage === totalPages}
            aria-label="Next page"
          >
            Next
          </button>
        </nav>
      </div>
    </div>
  );
};

export default Pegination;
