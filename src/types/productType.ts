export interface productTypes {
    name: string;
    brand: string;
    category: string;
    price: number;
}

export interface productQuery {
    filters?: {
        [key: string]: string; // filter by name, brand etc.
    };
    sort?: {
        [key: string]: 1 | -1;
    };
    limit?: number;
    offset?: number;
}

export interface ProductsApiShape {
    products?: productTypes[];
    data?: productTypes[];
    total?: number;
    count?: number;
}

export interface ProductsResponse {
    data: productTypes[];
    status: number;
    statusText: string;
    total: number;
}

export interface ProductTableDisplayProps {
  products: productTypes[];
  loading: boolean;
  error: string | null;
  hasActiveFilters: boolean;
  total: number;
  limit: number;
  offset: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (limit: number) => void;
  isFetching: boolean;
}
