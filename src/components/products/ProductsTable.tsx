import { useEffect, useMemo, useState } from "react";
import { useProductFetch } from "../../hooks/useProductFetch";
import useQueryParams from "../../hooks/useQueryParams";
import type { productTypes } from "../../types/productType";
import ProductQueryFilter from "./ProductQueryFilter";
import ProductTableDisplay from "./ProductTableDisplay";

//never fetch data on components keep in mind you were going to do this mistake here so this is remainder for you --->keep it in mind rajesh sir
const ProductsTable = () => {
  const { query, goToPage, updatePageSize, defaultLimit } = useQueryParams();

  const requestedLimit = query.limit ?? defaultLimit;
  const safeLimit = requestedLimit > 0 ? requestedLimit : defaultLimit;
  const offset = query.offset ?? 0;

  const [fetchAll, setFetchAll] = useState(false);

  const backendLimit = fetchAll ? 1000 : safeLimit;
  const backendOffset = fetchAll ? 0 : offset;

  const fetchQuery = useMemo(
    () => ({
      ...query,
      limit: backendLimit,
      offset: backendOffset,
    }),
    [query, backendLimit, backendOffset]
  );

  const {
    products: fetchedProducts,
    loading,
    error,
    total,
    isFetching,
  } = useProductFetch(fetchQuery);

  const fallbackMode = !total || total <= fetchedProducts.length;

  useEffect(() => {
    if (fetchAll) {
      return;
    }

    if (fallbackMode && fetchedProducts.length >= safeLimit) {
      setFetchAll(true);
    }
  }, [fetchAll, fallbackMode, fetchedProducts.length, safeLimit]);

  const filteredProducts = useMemo(() => {
    if (!query.filters) {
      return fetchedProducts;
    }

    return fetchedProducts.filter((product) => {
      const { name, brand, category, minPrice, maxPrice } = query.filters!;

      if (name && !product.name.toLowerCase().includes(name.toLowerCase())) {
        return false;
      }

      if (brand && product.brand.toLowerCase() !== brand.toLowerCase()) {
        return false;
      }

      if (
        category &&
        product.category.toLowerCase() !== category.toLowerCase()
      ) {
        return false;
      }

      if (minPrice) {
        const min = Number(minPrice);
        if (!Number.isNaN(min) && product.price < min) {
          return false;
        }
      }

      if (maxPrice) {
        const max = Number(maxPrice);
        if (!Number.isNaN(max) && product.price > max) {
          return false;
        }
      }

      return true;
    });
  }, [fetchedProducts, query.filters]);

  const sortedProducts = useMemo(() => {
    if (!query.sort) {
      return filteredProducts;
    }

    const [sortField, sortOrder] = Object.entries(query.sort)[0] ?? [];
    if (!sortField || !sortOrder) {
      return filteredProducts;
    }

    const direction = sortOrder === -1 ? -1 : 1;

    const getValue = (product: productTypes) => {
      switch (sortField) {
        case "name":
          return product.name;
        case "brand":
          return product.brand;
        case "category":
          return product.category;
        case "price":
          return product.price;
        default:
          return product.name;
      }
    };

    return [...filteredProducts].sort((a, b) => {
      const aValue = getValue(a);
      const bValue = getValue(b);

      if (typeof aValue === "number" && typeof bValue === "number") {
        return (aValue - bValue) * direction;
      }

      return aValue.toString().localeCompare(bValue.toString()) * direction;
    });
  }, [filteredProducts, query.sort]);

  const totalCount = fallbackMode ? sortedProducts.length : total;
  const totalPages = Math.max(1, Math.ceil(totalCount / safeLimit));
  const currentPage = Math.min(
    Math.max(1, Math.floor(offset / safeLimit) + 1),
    totalPages
  );
  const boundedOffset = fallbackMode ? (currentPage - 1) * safeLimit : offset;

  useEffect(() => {
    if (!fallbackMode) {
      return;
    }

    if (!fetchAll && offset > 0) {
      return;
    }

    if (totalCount === 0 && offset !== 0) {
      goToPage(1);
      return;
    }

    if (totalCount > 0 && offset !== boundedOffset) {
      goToPage(currentPage);
    }
  }, [
    fallbackMode,
    fetchAll,
    totalCount,
    offset,
    boundedOffset,
    goToPage,
    currentPage,
  ]);

  const paginatedProducts = useMemo(() => {
    if (!fallbackMode) {
      return sortedProducts;
    }

    return sortedProducts.slice(boundedOffset, boundedOffset + safeLimit);
  }, [sortedProducts, fallbackMode, boundedOffset, safeLimit]);

  const categories = useMemo(
    () => [...new Set(fetchedProducts.map((p) => p.category))],
    [fetchedProducts]
  );
  const brands = useMemo(
    () => [...new Set(fetchedProducts.map((p) => p.brand))],
    [fetchedProducts]
  );

  const hasActiveFilters = Boolean(
    query.filters && Object.keys(query.filters).length > 0
  );
  const hasActiveSort = Boolean(
    query.sort && Object.keys(query.sort).length > 0
  );

  const displayOffset = fallbackMode ? boundedOffset : offset;

  return (
    <div className="bg-white">
      {/* Filter Component */}
      <ProductQueryFilter
        categories={categories}
        brands={brands}
        hasActiveFilters={hasActiveFilters}
        hasActiveSort={hasActiveSort}
      />

      {/* Table Display Component */}
      <ProductTableDisplay
        products={paginatedProducts}
        loading={loading}
        error={error}
        hasActiveFilters={hasActiveFilters}
        total={totalCount}
        limit={safeLimit}
        offset={displayOffset}
        onPageChange={goToPage}
        onPageSizeChange={updatePageSize}
        isFetching={isFetching}
      />
    </div>
  );
};

export default ProductsTable;
