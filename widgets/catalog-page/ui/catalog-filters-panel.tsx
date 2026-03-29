import { BrandMultiSelect } from "@/features/catalog-filters/ui/brand-multi-select";
import { CategorySelect } from "@/features/catalog-filters/ui/category-select";
import { ClearAllFiltersChip } from "@/features/catalog-filters/ui/clear-all-filters-chip";
import { PriceRangeInputs } from "@/features/catalog-filters/ui/price-range-inputs";
import { RatingSelect } from "@/features/catalog-filters/ui/rating-select";
import { StockSelect } from "@/features/catalog-filters/ui/stock-select";
import { TagMultiSelect } from "@/features/catalog-filters/ui/tag-multi-select";
import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";
import type { FilterOptionCount } from "@/entities/product/model/filtering";
import { Card, CardContent } from "@/shared/ui/card";
import {
    CATALOG_FILTERS_DESCRIPTION,
    CATALOG_FILTERS_TITLE,
} from "@/shared/content/catalog-content";

type Props = {
    filters: FilterValues;
    categories: string[];
    minPrice: number;
    maxPrice: number;
    availableBrands: FilterOptionCount[];
    availableTags: FilterOptionCount[];
};

export function CatalogFiltersPanel({
    filters,
    categories,
    minPrice,
    maxPrice,
    availableBrands,
    availableTags,
}: Props) {
    return (
        <Card className="surface mb-7 overflow-hidden">
            <CardContent className="p-5 md:p-7">
                <div className="mb-5 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                    <div>
                        <h2 className="text-lg font-semibold">{CATALOG_FILTERS_TITLE}</h2>
                        <p className="text-sm text-muted-foreground">
                            {CATALOG_FILTERS_DESCRIPTION}
                        </p>
                    </div>

                    <ClearAllFiltersChip />
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                    <CategorySelect categories={categories} value={filters.category} />
                    <StockSelect value={filters.stock} />
                    <RatingSelect value={filters.minRating} />
                </div>

                <div className="mt-5">
                    <PriceRangeInputs
                        priceFrom={filters.priceFrom}
                        priceTo={filters.priceTo}
                        minPrice={minPrice}
                        maxPrice={maxPrice}
                    />
                </div>

                <div className="mt-5 grid gap-4 xl:grid-cols-2">
                    <BrandMultiSelect
                        availableBrands={availableBrands}
                        selectedBrands={filters.brands}
                    />
                    <TagMultiSelect availableTags={availableTags} selectedTags={filters.tags} />
                </div>
            </CardContent>
        </Card>
    );
}
