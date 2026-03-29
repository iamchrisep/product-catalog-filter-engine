import { ActiveFilters } from "@/features/catalog-filters/ui/active-filters";
import { ClearAllFiltersChip } from "@/features/catalog-filters/ui/clear-all-filters-chip";
import { PerPageSelect } from "@/features/catalog-filters/ui/per-page-select";
import { SortSelect } from "@/features/catalog-filters/ui/sort-select";
import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";
import { ResultsSummary } from "@/entities/product/ui/results-summary";
import { CATALOG_RESULTS_ID } from "@/shared/content/catalog-content";

type Props = {
    filters: FilterValues;
    totalItems: number;
    currentPage: number;
    totalPages: number;
    startIndex: number;
    endIndex: number;
};

export function CatalogResultsToolbar({
    filters,
    totalItems,
    currentPage,
    totalPages,
    startIndex,
    endIndex,
}: Props) {
    return (
        <section
            id={CATALOG_RESULTS_ID}
            className="mb-5 flex scroll-mt-6 flex-col gap-4 lg:flex-row lg:items-start lg:justify-between"
        >
            <div className="space-y-3">
                <ResultsSummary
                    totalItems={totalItems}
                    currentPage={currentPage}
                    totalPages={totalPages}
                    startIndex={startIndex}
                    endIndex={endIndex}
                    filters={filters}
                />

                <div className="flex flex-wrap items-center gap-3">
                    <ActiveFilters filters={filters} />
                    <ClearAllFiltersChip />
                </div>
            </div>

            <div className="flex flex-col gap-3 sm:items-end">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-end sm:gap-2">
                    <div className="w-full sm:w-[180px]">
                        <SortSelect value={filters.sort} />
                    </div>
                    <div className="w-full sm:w-[132px]">
                        <PerPageSelect value={filters.perPage} />
                    </div>
                </div>
            </div>
        </section>
    );
}
