import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";
import type { ProductCardItem } from "@/entities/product/model/types";

export type FilterOptionCount = {
    value: string;
    count: number;
};

type ProductPredicate = (product: ProductCardItem) => boolean;

type FacetFilterKey =
    | "q"
    | "category"
    | "stock"
    | "brands"
    | "minRating"
    | "priceFrom"
    | "priceTo"
    | "tags";

const PRODUCT_SORTERS: Record<
    FilterValues["sort"],
    (products: ProductCardItem[]) => ProductCardItem[]
> = {
    featured: (products) => [...products],
    "price-asc": (products) => [...products].sort((left, right) => left.price - right.price),
    "price-desc": (products) => [...products].sort((left, right) => right.price - left.price),
    "rating-desc": (products) => [...products].sort((left, right) => right.rating - left.rating),
    "title-asc": (products) =>
        [...products].sort((left, right) => left.title.localeCompare(right.title)),
};

export function applyProductFilters(products: ProductCardItem[], filters: FilterValues) {
    return sortProducts(filterProducts(products, buildProductPredicates(filters)), filters.sort);
}

export function paginateProducts(products: ProductCardItem[], page: number, itemsPerPage: number) {
    const totalItems = products.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
    const currentPage = clamp(page, 1, totalPages);

    const startIndexOffset = (currentPage - 1) * itemsPerPage;
    const endIndexOffset = startIndexOffset + itemsPerPage;
    const items = products.slice(startIndexOffset, endIndexOffset);

    return {
        items,
        totalItems,
        totalPages,
        currentPage,
        startIndex: totalItems ? startIndexOffset + 1 : 0,
        endIndex: totalItems ? Math.min(endIndexOffset, totalItems) : 0,
    };
}

export function getAvailableBrands(
    products: ProductCardItem[],
    filters: FilterValues
): FilterOptionCount[] {
    return countFacetValues(
        filterProducts(products, buildProductPredicates(filters, ["brands"])),
        (product) => (product.brand ? [product.brand] : [])
    );
}

export function getAvailableTags(
    products: ProductCardItem[],
    filters: FilterValues
): FilterOptionCount[] {
    return countFacetValues(
        filterProducts(products, buildProductPredicates(filters, ["tags"])),
        (product) => product.tags
    );
}

function buildProductPredicates(
    filters: FilterValues,
    omittedKeys: FacetFilterKey[] = []
): ProductPredicate[] {
    const activePredicates: ProductPredicate[] = [];

    if (!omittedKeys.includes("q") && filters.q.trim()) {
        const query = filters.q.trim().toLowerCase();

        activePredicates.push((product) => {
            return (
                product.title.toLowerCase().includes(query) ||
                product.description.toLowerCase().includes(query) ||
                product.brand.toLowerCase().includes(query) ||
                product.tags.some((tag) => tag.toLowerCase().includes(query))
            );
        });
    }

    if (!omittedKeys.includes("category") && filters.category) {
        activePredicates.push((product) => product.category === filters.category);
    }

    if (!omittedKeys.includes("stock") && filters.stock) {
        activePredicates.push((product) => {
            switch (filters.stock) {
                case "in-stock":
                    return product.stockLabel === "In Stock";
                case "low-stock":
                    return product.stockLabel === "Low Stock";
                case "out-of-stock":
                    return product.stockLabel === "Out of Stock";
                default:
                    return true;
            }
        });
    }

    if (!omittedKeys.includes("brands") && filters.brands.length) {
        activePredicates.push((product) => filters.brands.includes(product.brand));
    }

    if (!omittedKeys.includes("minRating") && filters.minRating) {
        activePredicates.push((product) => product.rating >= filters.minRating!);
    }

    if (!omittedKeys.includes("priceFrom") && typeof filters.priceFrom === "number") {
        activePredicates.push((product) => product.price >= filters.priceFrom!);
    }

    if (!omittedKeys.includes("priceTo") && typeof filters.priceTo === "number") {
        activePredicates.push((product) => product.price <= filters.priceTo!);
    }

    if (!omittedKeys.includes("tags") && filters.tags.length) {
        activePredicates.push((product) => filters.tags.some((tag) => product.tags.includes(tag)));
    }

    return activePredicates;
}

function filterProducts(products: ProductCardItem[], predicates: ProductPredicate[]) {
    if (!predicates.length) {
        return products;
    }

    return products.filter((product) => predicates.every((predicate) => predicate(product)));
}

function sortProducts(products: ProductCardItem[], sort: FilterValues["sort"]) {
    return PRODUCT_SORTERS[sort](products);
}

function countFacetValues(
    products: ProductCardItem[],
    getValues: (product: ProductCardItem) => string[]
): FilterOptionCount[] {
    const counts = new Map<string, number>();

    products.forEach((product) => {
        getValues(product).forEach((value) => {
            counts.set(value, (counts.get(value) ?? 0) + 1);
        });
    });

    return [...counts.entries()]
        .map(([value, count]) => ({ value, count }))
        .sort((left, right) => left.value.localeCompare(right.value));
}

function clamp(value: number, min: number, max: number) {
    return Math.min(Math.max(value, min), max);
}
