"use client";

import { RotateCcw } from "lucide-react";
import { Button } from "@/shared/ui/button";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";

export function ClearAllFiltersChip() {
    const { resetFilters, searchParams } = useFilterParams();

    if (!searchParams.toString()) {
        return null;
    }

    return (
        <Button
            variant="outline"
            onClick={resetFilters}
            className="rounded-full border-border/70 bg-card px-4 py-2.5 text-sm font-medium shadow-sm hover:bg-accent"
        >
            <RotateCcw className="mr-2 h-4 w-4" />
            Clear all
        </Button>
    );
}
