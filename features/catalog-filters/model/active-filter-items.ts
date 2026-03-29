import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";
import {
    STOCK_LABEL_BY_FILTER,
    SORT_LABEL_BY_VALUE,
    DEFAULT_SORT,
    DEFAULT_PER_PAGE,
} from "@/features/catalog-filters/model/filter-config";
import { humanizeSlug, formatRatingLabel } from "@/entities/product/model/formatters";
import { buildHrefFromFilters } from "@/features/catalog-filters/model/query-string";

export type ActiveFilterItem = {
    key: string;
    label: string;
    href: string;
};

export function getActiveFilterItems(filters: FilterValues): ActiveFilterItem[] {
    return [
        filters.q ? buildSimpleFilterItem(filters, "q", `Search: ${filters.q}`, { q: "" }) : null,
        filters.category
            ? buildSimpleFilterItem(
                  filters,
                  "category",
                  `Category: ${humanizeSlug(filters.category)}`,
                  {
                      category: "",
                  }
              )
            : null,
        filters.stock
            ? buildSimpleFilterItem(
                  filters,
                  "stock",
                  `Stock: ${STOCK_LABEL_BY_FILTER[filters.stock] ?? filters.stock}`,
                  { stock: "" }
              )
            : null,
        ...filters.brands.map((brand) =>
            buildArrayFilterItem(filters, "brand", brand, filters.brands, "Brand")
        ),
        ...filters.tags.map((tag) =>
            buildArrayFilterItem(filters, "tag", tag, filters.tags, "Tag", humanizeSlug)
        ),
        filters.minRating
            ? buildSimpleFilterItem(
                  filters,
                  "minRating",
                  `Rating: ${formatRatingLabel(filters.minRating)}`,
                  { minRating: undefined }
              )
            : null,
        typeof filters.priceFrom === "number"
            ? buildSimpleFilterItem(filters, "priceFrom", `Price from: $${filters.priceFrom}`, {
                  priceFrom: undefined,
              })
            : null,
        typeof filters.priceTo === "number"
            ? buildSimpleFilterItem(filters, "priceTo", `Price to: $${filters.priceTo}`, {
                  priceTo: undefined,
              })
            : null,
        filters.sort !== DEFAULT_SORT
            ? buildSimpleFilterItem(
                  filters,
                  "sort",
                  `Sort: ${SORT_LABEL_BY_VALUE[filters.sort] ?? filters.sort}`,
                  { sort: DEFAULT_SORT }
              )
            : null,
        filters.perPage !== DEFAULT_PER_PAGE
            ? buildSimpleFilterItem(filters, "perPage", `Per page: ${filters.perPage}`, {
                  perPage: DEFAULT_PER_PAGE,
              })
            : null,
    ].filter(Boolean) as ActiveFilterItem[];
}

function buildSimpleFilterItem(
    filters: FilterValues,
    key: string,
    label: string,
    overrides: Partial<FilterValues>
): ActiveFilterItem {
    return {
        key,
        label,
        href: buildHrefFromFilters(filters, overrides),
    };
}

function buildArrayFilterItem(
    filters: FilterValues,
    keyPrefix: string,
    currentValue: string,
    values: string[],
    labelPrefix: string,
    formatter: (value: string) => string = (value) => value
): ActiveFilterItem {
    return {
        key: `${keyPrefix}-${currentValue}`,
        label: `${labelPrefix}: ${formatter(currentValue)}`,
        href: buildHrefFromFilters(filters, {
            [`${keyPrefix}s`]: values.filter((value) => value !== currentValue),
        } as Partial<FilterValues>),
    };
}
