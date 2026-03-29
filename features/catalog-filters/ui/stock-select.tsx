"use client";

import { FilterSelectField } from "@/features/catalog-filters/ui/filter-select-field";
import { STOCK_OPTIONS } from "@/features/catalog-filters/model/filter-config";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";
import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";

type Props = {
    value: FilterValues["stock"];
};

export function StockSelect({ value }: Props) {
    const { updateFilters } = useFilterParams();

    return (
        <FilterSelectField
            id="stock-filter"
            label="Stock Status"
            ariaLabel="Filter by stock status"
            value={value}
            options={STOCK_OPTIONS}
            placeholder="All stock statuses"
            emptyOptionLabel="All stock statuses"
            onChange={(nextValue) =>
                updateFilters({
                    stock: (nextValue || "") as FilterValues["stock"],
                })
            }
        />
    );
}
