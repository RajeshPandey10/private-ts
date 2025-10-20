import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { productQuery } from '../types/productType';

const DEFAULT_LIMIT = 10;

/**
 * useQueryParams
 * - Syncs filter/sort state with URL search params
 * - Persists across page reloads
 * - Provides clear functionality
 */
export const useQueryParams = () => {
    const [searchParams, setSearchParams] = useSearchParams();

    // Parse current URL params into productQuery format
    const getQueryFromUrl = useCallback((): productQuery => {
        const params: productQuery = {};

        // Parse limit and offset
        const limit = searchParams.get('limit');
        const offset = searchParams.get('offset');
        if (limit) {
            params.limit = parseInt(limit);
        }
        if (offset) params.offset = parseInt(offset);

        // Parse sort
        const sortBy = searchParams.get('sortBy');
        const sortOrder = searchParams.get('sortOrder');
        if (sortBy && sortOrder) {
            const order = parseInt(sortOrder);
            if (order === 1 || order === -1) {
                params.sort = { [sortBy]: order };
            }
        }

        // Parse filters
        const category = searchParams.get('category');
        const brand = searchParams.get('brand');
        const name = searchParams.get('name');
        const minPrice = searchParams.get('minPrice');
        const maxPrice = searchParams.get('maxPrice');

        if (category || brand || name || minPrice || maxPrice) {
            params.filters = {};
            if (category) params.filters.category = category;
            if (brand) params.filters.brand = brand;
            if (name) params.filters.name = name;
            if (minPrice) params.filters.minPrice = minPrice;
            if (maxPrice) params.filters.maxPrice = maxPrice;
        }

        return params;
    }, [searchParams]);

    // Update URL with new query parameters
    const updateQuery = useCallback((newQuery: productQuery) => {
        const newParams = new URLSearchParams();

        // Add limit and offset
        if (typeof newQuery.limit === 'number') {
            newParams.set('limit', newQuery.limit.toString());
        }
        if (typeof newQuery.offset === 'number') {
            newParams.set('offset', newQuery.offset.toString());
        }

        // Add sort
        if (newQuery.sort) {
            const [sortBy, sortOrder] = Object.entries(newQuery.sort)[0];
            newParams.set('sortBy', sortBy);
            newParams.set('sortOrder', sortOrder.toString());
        }

        // Add filters
        if (newQuery.filters) {
            Object.entries(newQuery.filters).forEach(([key, value]) => {
                if (value) newParams.set(key, value);
            });
        }

        setSearchParams(newParams);
    }, [setSearchParams]);

    // Clear all filters and sorting
    const clearQuery = useCallback(() => {
        setSearchParams(new URLSearchParams());
    }, [setSearchParams]);

    // Update specific filter/sort
    const updateFilter = useCallback((key: string, value: string | null) => {
        const currentQuery = getQueryFromUrl();

        if (!currentQuery.filters) currentQuery.filters = {};

        if (value) {
            currentQuery.filters[key] = value;
        } else {
            delete currentQuery.filters[key];
        }

        currentQuery.offset = 0;

        updateQuery(currentQuery);
    }, [getQueryFromUrl, updateQuery]);

    const updateSort = useCallback((sortBy: string, sortOrder: 1 | -1) => {
        const currentQuery = getQueryFromUrl();
        currentQuery.sort = { [sortBy]: sortOrder };
        currentQuery.offset = 0;
        updateQuery(currentQuery);
    }, [getQueryFromUrl, updateQuery]);

    const goToPage = useCallback((page: number) => {
        const currentQuery = getQueryFromUrl();
        const limit = currentQuery.limit ?? DEFAULT_LIMIT;
        const safePage = Math.max(1, page);
        currentQuery.limit = limit;
        currentQuery.offset = (safePage - 1) * limit;
        updateQuery(currentQuery);
    }, [getQueryFromUrl, updateQuery]);

    const updatePageSize = useCallback((limit: number) => {
        const currentQuery = getQueryFromUrl();
        currentQuery.limit = limit;
        currentQuery.offset = 0;
        updateQuery(currentQuery);
    }, [getQueryFromUrl, updateQuery]);

    const query = useMemo(() => getQueryFromUrl(), [getQueryFromUrl]);

    return {
        query,
        updateQuery,
        updateFilter,
        updateSort,
        clearQuery,
        goToPage,
        updatePageSize,
        defaultLimit: DEFAULT_LIMIT,
    };
};

export default useQueryParams;