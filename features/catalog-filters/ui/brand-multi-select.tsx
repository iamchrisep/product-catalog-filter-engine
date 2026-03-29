"use client";

import { FacetMultiSelect } from "@/features/catalog-filters/ui/facet-multi-select";
import type { FilterOptionCount } from "@/entities/product/model/filtering";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";

type Props = {
    availableBrands: FilterOptionCount[];
    selectedBrands: string[];
};

export function BrandMultiSelect({ availableBrands, selectedBrands }: Props) {
    const { updateFilters } = useFilterParams();

    return (
        <FacetMultiSelect
            legend="Brands"
            emptyMessage="No brands available"
            availableOptions={availableBrands}
            selectedValues={selectedBrands}
            onToggle={(brand) => {
                const nextBrands = selectedBrands.includes(brand)
                    ? selectedBrands.filter((item) => item !== brand)
                    : [...selectedBrands, brand];

                updateFilters({ brands: nextBrands });
            }}
        />
    );
}
