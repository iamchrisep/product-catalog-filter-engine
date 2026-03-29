import {EmptyState} from "@/entities/product/ui/empty-state";
import {ErrorState} from "@/entities/product/ui/error-state";
import {Pagination} from "@/entities/product/ui/pagination";
import {ProductGrid} from "@/entities/product/ui/product-grid";
import {CATALOG_TITLE} from "@/shared/content/catalog-content";
import type {SearchParams} from "@/shared/types/search-params";
import {getCatalogPageData} from "@/widgets/catalog-page/model/get-catalog-page-data";
import {resolveSearchParams} from "@/widgets/catalog-page/model/resolve-search-params";
import {CatalogFiltersPanel} from "@/widgets/catalog-page/ui/catalog-filters-panel";
import {CatalogPageHeader} from "@/widgets/catalog-page/ui/catalog-page-header";
import {CatalogResultsToolbar} from "@/widgets/catalog-page/ui/catalog-results-toolbar";
import {CatalogSearchBar} from "@/widgets/catalog-page/ui/catalog-search-bar";

type PageProps = {
    searchParams?: Promise<SearchParams> | SearchParams;
};

type HomePageData =
    | {
    status: "success";
    filters: Awaited<ReturnType<typeof getCatalogPageData>>["filters"];
    filterOptions: Awaited<ReturnType<typeof getCatalogPageData>>["filterOptions"];
    availableBrands: Awaited<ReturnType<typeof getCatalogPageData>>["availableBrands"];
    availableTags: Awaited<ReturnType<typeof getCatalogPageData>>["availableTags"];
    pagination: Awaited<ReturnType<typeof getCatalogPageData>>["pagination"];
}
    | {
    status: "error";
};

export default async function HomePage({searchParams}: PageProps) {
    const resolvedSearchParams = await resolveSearchParams(searchParams);
    const data = await loadHomePageData(resolvedSearchParams);

    if (data.status === "error") {
        return (
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 lg:py-14">
                <section className="mb-8 space-y-3">
                    <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                        {CATALOG_TITLE}
                    </h1>
                </section>
                <ErrorState/>
            </main>
        );
    }

    const {
        filters,
        filterOptions,
        availableBrands,
        availableTags,
        pagination,
    } = data;

    return (
        <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 lg:py-14">
            <CatalogPageHeader/>
            <CatalogSearchBar value={filters.q}/>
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
                    <ProductGrid products={pagination.items}/>
                    <Pagination
                        className="mt-8"
                        currentPage={pagination.currentPage}
                        totalPages={pagination.totalPages}
                        filters={filters}
                    />
                </>
            ) : (
                <EmptyState/>
            )}
        </main>
    );
}

async function loadHomePageData(
    resolvedSearchParams: SearchParams
): Promise<HomePageData> {
    try {
        const data = await getCatalogPageData(resolvedSearchParams);

        return {
            status: "success",
            ...data,
        };
    } catch {
        return {
            status: "error",
        };
    }
}