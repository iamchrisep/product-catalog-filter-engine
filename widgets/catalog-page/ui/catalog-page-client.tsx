"use client";

import { useMemo } from "react";
import { useSearchParams } from "next/navigation";
import {
    applyProductFilters,
    getAvailableBrands,
    getAvailableTags,
    paginateProducts,
} from "@/entities/product/model/filtering";
import type { ProductCardItem } from "@/entities/product/model/types";
import { EmptyState } from "@/entities/product/ui/empty-state";
import { Pagination } from "@/entities/product/ui/pagination";
import { ProductGrid } from "@/entities/product/ui/product-grid";
import { parseFilters, searchParamsToRecord } from "@/features/catalog-filters/model/query-string";
import { CatalogFiltersPanel } from "@/widgets/catalog-page/ui/catalog-filters-panel";
import { CatalogPageHeader } from "@/widgets/catalog-page/ui/catalog-page-header";
import { CatalogResultsToolbar } from "@/widgets/catalog-page/ui/catalog-results-toolbar";
import { CatalogSearchBar } from "@/widgets/catalog-page/ui/catalog-search-bar";

type FilterOptions = {
    categories: string[];
    minPrice: number;
    maxPrice: number;
};

type Props = {
    products: ProductCardItem[];
    filterOptions: FilterOptions;
};

export function CatalogPageClient({ products, filterOptions }: Props) {
    const searchParams = useSearchParams();

    const filters = useMemo(() => {
        return parseFilters(searchParamsToRecord(searchParams));
    }, [searchParams]);

    const availableBrands = useMemo(() => {
        return getAvailableBrands(products, filters);
    }, [products, filters]);

    const availableTags = useMemo(() => {
        return getAvailableTags(products, filters);
    }, [products, filters]);

    const filteredProducts = useMemo(() => {
        return applyProductFilters(products, filters);
    }, [products, filters]);

    const pagination = useMemo(() => {
        return paginateProducts(filteredProducts, filters.page, filters.perPage);
    }, [filteredProducts, filters.page, filters.perPage]);

    return (
        <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 lg:py-14">
            <CatalogPageHeader />
            <CatalogSearchBar value={filters.q} />
            <CatalogFiltersPanel
                filters={filters}
                categories={filterOptions.categories}
                minPrice={filterOptions.minPrice}
                maxPrice={filterOptions.maxPrice}
                availableBrands={availableBrands}
                availableTags={availableTags}
            />
            <CatalogResultsToolbar
                filters={filters}
                totalItems={pagination.totalItems}
                currentPage={pagination.currentPage}
                totalPages={pagination.totalPages}
                startIndex={pagination.startIndex}
                endIndex={pagination.endIndex}
            />

            {pagination.items.length ? (
                <>
                    <ProductGrid products={pagination.items} />
                    <Pagination
                        className="mt-8"
                        currentPage={pagination.currentPage}
                        totalPages={pagination.totalPages}
                        filters={filters}
                    />
                </>
            ) : (
                <EmptyState />
            )}
        </main>
    );
}
