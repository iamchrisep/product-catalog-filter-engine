"use client";

import { FilterSelectField } from "@/features/catalog-filters/ui/filter-select-field";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";
import { humanizeSlug } from "@/entities/product/model/formatters";
import type { SelectOption } from "@/features/catalog-filters/model/filter-config";

type Props = {
    categories: string[];
    value: string;
};

export function CategorySelect({ categories, value }: Props) {
    const { updateFilters } = useFilterParams();

    const categoryOptions: SelectOption<string>[] = categories.map((category) => ({
        value: category,
        label: humanizeSlug(category),
    }));

    return (
        <FilterSelectField
            id="category-filter"
            label="Category"
            ariaLabel="Filter by category"
            value={value}
            options={categoryOptions}
            placeholder="All categories"
            emptyOptionLabel="All categories"
            onChange={(nextValue) =>
                updateFilters({ category: typeof nextValue === "string" ? nextValue : "" })
            }
        />
    );
}
