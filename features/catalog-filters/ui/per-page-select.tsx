"use client";

import { FilterSelectField } from "@/features/catalog-filters/ui/filter-select-field";
import { PER_PAGE_OPTIONS } from "@/features/catalog-filters/model/filter-config";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";
import { PerPageValue } from "@/features/catalog-filters/model/filter-schema";

type Props = {
    value: PerPageValue;
};

export function PerPageSelect({ value }: Props) {
    const { updateFilters } = useFilterParams();

    return (
        <FilterSelectField
            id="per-page-filter"
            label="Items Per Page"
            ariaLabel="Items per page"
            value={value}
            options={PER_PAGE_OPTIONS}
            placeholder="Items per page"
            onChange={(nextValue) =>
                updateFilters({
                    perPage: nextValue === "" ? value : nextValue,
                })
            }
        />
    );
}
