import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";
import type { SortOption, StockFilter } from "@/entities/product/model/types";

export type SelectOption<T extends string | number> = {
    value: T;
    label: string;
};

export const DEFAULT_PER_PAGE = 9;
export const DEFAULT_SORT: SortOption = "featured";

export const PER_PAGE_OPTIONS = [
    { value: 6, label: "6 per page" },
    { value: 9, label: "9 per page" },
    { value: 12, label: "12 per page" },
    { value: 18, label: "18 per page" },
] as const satisfies readonly SelectOption<number>[];

export const SORT_OPTIONS = [
    { value: "featured", label: "Featured" },
    { value: "price-asc", label: "Price: Low to High" },
    { value: "price-desc", label: "Price: High to Low" },
    { value: "rating-desc", label: "Rating: High to Low" },
    { value: "title-asc", label: "Title: A to Z" },
] as const satisfies readonly SelectOption<SortOption>[];

export const STOCK_OPTIONS = [
    { value: "in-stock", label: "In Stock" },
    { value: "low-stock", label: "Low Stock" },
    { value: "out-of-stock", label: "Out of Stock" },
] as const satisfies readonly SelectOption<Exclude<StockFilter, "">>[];

export const RATING_OPTIONS = [
    { value: 4, label: "4★ & up" },
    { value: 3, label: "3★ & up" },
    { value: 2, label: "2★ & up" },
    { value: 1, label: "1★ & up" },
] as const satisfies readonly SelectOption<number>[];

export const STOCK_LABEL_BY_FILTER: Record<Exclude<FilterValues["stock"], "">, string> = {
    "in-stock": "In Stock",
    "low-stock": "Low Stock",
    "out-of-stock": "Out of Stock",
};

export const SORT_LABEL_BY_VALUE = Object.fromEntries(
    SORT_OPTIONS.map((option) => [option.value, option.label])
) as Record<SortOption, string>;
