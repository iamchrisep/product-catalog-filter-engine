"use client";

import { FilterSelectField } from "@/features/catalog-filters/ui/filter-select-field";
import { RATING_OPTIONS } from "@/features/catalog-filters/model/filter-config";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";

type Props = {
    value?: number;
};

export function RatingSelect({ value }: Props) {
    const { updateFilters } = useFilterParams();

    return (
        <FilterSelectField
            id="rating-filter"
            label="Minimum Rating"
            ariaLabel="Filter by minimum rating"
            value={value ?? ""}
            options={RATING_OPTIONS}
            placeholder="Any rating"
            emptyOptionLabel="Any rating"
            onChange={(nextValue) =>
                updateFilters({
                    minRating: typeof nextValue === "number" ? nextValue : undefined,
                })
            }
        />
    );
}
