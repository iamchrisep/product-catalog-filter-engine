"use client";

import { SearchX } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";

export function EmptyState() {
    const { resetFilters } = useFilterParams();

    return (
        <div className="surface p-10 text-center">
            <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-secondary">
                <SearchX className="h-6 w-6 text-secondary-foreground" />
            </div>
            <h2 className="text-xl font-semibold">No products found</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
                Try adjusting your search, widening your price range, or clearing the filters.
            </p>

            <Button className="mt-5 rounded-xl px-5 shadow-sm" onClick={resetFilters}>
                Reset filters
            </Button>
        </div>
    );
}
