"use client";

import { FilterSelectField } from "@/features/catalog-filters/ui/filter-select-field";
import { SORT_OPTIONS } from "@/features/catalog-filters/model/filter-config";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";
import type { SortOption } from "@/entities/product/model/types";

type Props = {
    value: SortOption;
};

export function SortSelect({ value }: Props) {
    const { updateFilters } = useFilterParams();

    return (
        <FilterSelectField
            id="sort-filter"
            label="Sort By"
            ariaLabel="Sort products"
            value={value}
            options={SORT_OPTIONS}
            placeholder="Sort by"
            onChange={(nextValue) => updateFilters({ sort: nextValue as SortOption })}
        />
    );
}
