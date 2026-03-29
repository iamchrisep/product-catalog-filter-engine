"use client";

import { FacetMultiSelect } from "@/features/catalog-filters/ui/facet-multi-select";
import type { FilterOptionCount } from "@/entities/product/model/filtering";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";
import { humanizeSlug } from "@/entities/product/model/formatters";

type Props = {
    availableTags: FilterOptionCount[];
    selectedTags: string[];
};

export function TagMultiSelect({ availableTags, selectedTags }: Props) {
    const { updateFilters } = useFilterParams();

    return (
        <FacetMultiSelect
            legend="Tags"
            emptyMessage="No tags available"
            availableOptions={availableTags}
            selectedValues={selectedTags}
            formatLabel={humanizeSlug}
            onToggle={(tag) => {
                const nextTags = selectedTags.includes(tag)
                    ? selectedTags.filter((item) => item !== tag)
                    : [...selectedTags, tag];

                updateFilters({ tags: nextTags });
            }}
        />
    );
}
