import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";

type Props = {
    totalItems: number;
    currentPage: number;
    totalPages: number;
    startIndex: number;
    endIndex: number;
    filters: FilterValues;
};

export function ResultsSummary({
    totalItems,
    currentPage,
    totalPages,
    startIndex,
    endIndex,
    filters,
}: Props) {
    const hasActiveFilters =
        Boolean(filters.q) ||
        Boolean(filters.category) ||
        Boolean(filters.stock) ||
        Boolean(filters.brands.length) ||
        Boolean(filters.tags.length) ||
        typeof filters.priceFrom === "number" ||
        typeof filters.priceTo === "number" ||
        Boolean(filters.minRating);

    return (
        <div aria-live="polite" aria-atomic="true" role="status" className="space-y-1">
            <p className="text-base font-semibold text-foreground">
                {totalItems} matching product{totalItems === 1 ? "" : "s"}
            </p>
            {totalItems > 0 ? (
                <p className="text-sm text-muted-foreground">
                    Showing {startIndex}–{endIndex} on page {currentPage} of {totalPages}
                </p>
            ) : null}
            {hasActiveFilters ? (
                <p className="text-sm text-muted-foreground">
                    Results update based on your active filters.
                </p>
            ) : null}
        </div>
    );
}
