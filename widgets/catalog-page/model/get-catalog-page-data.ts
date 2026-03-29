import "server-only";

import { parseFilters } from "@/features/catalog-filters/model/query-string";
import { deriveFilterOptions } from "@/entities/product/model/derived-options";
import {
    applyProductFilters,
    getAvailableBrands,
    getAvailableTags,
    paginateProducts,
} from "@/entities/product/model/filtering";
import { normalizeProducts } from "@/entities/product/model/normalizers";
import { fetchProducts } from "@/shared/api/products";
import type { SearchParams } from "@/shared/types/search-params";

export async function getCatalogPageData(searchParams: SearchParams) {
    const filters = parseFilters(searchParams);

    const rawProducts = await fetchProducts();
    const products = normalizeProducts(rawProducts);

    const filterOptions = deriveFilterOptions(products);
    const availableBrands = getAvailableBrands(products, filters);
    const availableTags = getAvailableTags(products, filters);

    const filteredProducts = applyProductFilters(products, filters);
    const pagination = paginateProducts(filteredProducts, filters.page, filters.perPage);

    return {
        filters,
        filterOptions,
        availableBrands,
        availableTags,
        pagination,
    };
}

export type CatalogPageData = Awaited<ReturnType<typeof getCatalogPageData>>;
