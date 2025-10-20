import axios from "axios";
import config from "../config/config";
import type { productQuery, ProductsApiShape, productTypes } from "../types/productType";



const normaliseResponse = (payload: ProductsApiShape | productTypes[]) => {
    if (Array.isArray(payload)) {
        return {
            products: payload,
            total: payload.length,
        };
    }

    const products = payload.products ?? payload.data ?? [];
    const total = payload.total ?? payload.count ?? products.length;

    return { products, total };
};

export const getAll = async ({
    limit = 2,
    offset = 0,
    sort = {},
    filters = {},
}: productQuery) => {
    const safeLimit = Math.max(limit, 1);

    const params: Record<string, string> = {
        limit: safeLimit.toString(),
        offset: offset.toString(),
        skip: offset.toString(),
        page: (Math.floor(offset / safeLimit) + 1).toString(),
    };

    const [sortField, sortDirection] = Object.entries(sort)[0] ?? [];
    if (sortField) {
        params.sortBy = sortField;
        params.sortOrder = Number(sortDirection) === -1 ? "desc" : "asc";
    }

    Object.entries(filters).forEach(([key, value]) => {
        if (value === undefined || value === null || value === "") return;
        params[key] = value;
    });

    const response = await axios.get(`${config.apiUrl}/products`, {
        params,
    });

    const { products, total } = normaliseResponse(response.data);

    return {
        data: products,
        status: response.status,
        statusText: response.statusText,
        total,
    };
};

