import { useQuery } from '@tanstack/react-query';
import { getAll } from '../api/products';
import type { productQuery, ProductsResponse } from '../types/productType';


export const useProductFetch = (query?: productQuery) => {
    const {
        data,
        isLoading: loading,
        error,
        isFetching,
    } = useQuery<ProductsResponse>({
        queryKey: ['products', query ?? {}],
        queryFn: () => getAll(query ?? {}),
        placeholderData: (previousData) => previousData,
        staleTime: 1000 * 60 * 5,
        retry: 2,
    });

    return {
        loading,
        isFetching,
        error: error ? (error as Error).message : null,
        products: data?.data ?? [],
        total: data?.total ?? 0,
    };
};
