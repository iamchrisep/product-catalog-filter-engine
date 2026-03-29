import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";
import { filterSchema } from "@/features/catalog-filters/model/filter-schema";
import { DEFAULT_PER_PAGE, DEFAULT_SORT } from "@/features/catalog-filters/model/filter-config";

const FILTER_KEYS: (keyof FilterValues)[] = [
    "q",
    "category",
    "stock",
    "brands",
    "minRating",
    "priceFrom",
    "priceTo",
    "tags",
    "sort",
    "page",
    "perPage",
];

type SearchParamValue = string | string[] | undefined;
type SearchParamRecord = Record<string, SearchParamValue>;
type SearchParamsLike = Pick<URLSearchParams, "get">;

export function parseFilters(searchParams: SearchParamRecord): FilterValues {
    const parsed = filterSchema.parse({
        q: getStringParam(searchParams.q),
        category: getStringParam(searchParams.category),
        stock: getStringParam(searchParams.stock),
        brands: getStringParam(searchParams.brands),
        minRating: getOptionalStringParam(searchParams.minRating),
        priceFrom: getOptionalStringParam(searchParams.priceFrom),
        priceTo: getOptionalStringParam(searchParams.priceTo),
        tags: getStringParam(searchParams.tags),
        sort: getStringParam(searchParams.sort) || DEFAULT_SORT,
        page: getStringParam(searchParams.page) || "1",
        perPage: getStringParam(searchParams.perPage) || String(DEFAULT_PER_PAGE),
    });

    if (
        typeof parsed.priceFrom === "number" &&
        typeof parsed.priceTo === "number" &&
        parsed.priceFrom > parsed.priceTo
    ) {
        return {
            ...parsed,
            priceFrom: parsed.priceTo,
            priceTo: parsed.priceFrom,
        };
    }

    return parsed;
}

export function searchParamsToRecord(searchParams: SearchParamsLike): SearchParamRecord {
    return {
        q: searchParams.get("q") ?? undefined,
        category: searchParams.get("category") ?? undefined,
        stock: searchParams.get("stock") ?? undefined,
        brands: searchParams.get("brands") ?? undefined,
        minRating: searchParams.get("minRating") ?? undefined,
        priceFrom: searchParams.get("priceFrom") ?? undefined,
        priceTo: searchParams.get("priceTo") ?? undefined,
        tags: searchParams.get("tags") ?? undefined,
        sort: searchParams.get("sort") ?? undefined,
        page: searchParams.get("page") ?? undefined,
        perPage: searchParams.get("perPage") ?? undefined,
    };
}

export function createQueryString(currentParams: URLSearchParams, updates: Partial<FilterValues>) {
    const params = new URLSearchParams(currentParams.toString());
    const shouldResetPage = Object.keys(updates).some((key) => key !== "page");

    if (shouldResetPage) {
        params.delete("page");
    }

    Object.entries(updates).forEach(([key, value]) => {
        if (shouldDeleteParam(key as keyof FilterValues, value)) {
            params.delete(key);
            return;
        }

        params.set(key, serializeValue(value));
    });

    return params.toString();
}

export function buildHrefFromFilters(
    filters: FilterValues,
    overrides: Partial<FilterValues> = {},
    pathname = "/"
) {
    const mergedFilters: Partial<FilterValues> = {
        ...filters,
        ...overrides,
    };

    if (Object.keys(overrides).some((key) => key !== "page")) {
        mergedFilters.page = 1;
    }

    const params = new URLSearchParams();

    FILTER_KEYS.forEach((key) => {
        const value = mergedFilters[key];

        if (!shouldDeleteParam(key, value)) {
            params.set(key, serializeValue(value));
        }
    });

    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
}

function getStringParam(value: SearchParamValue) {
    return typeof value === "string" ? value : "";
}

function getOptionalStringParam(value: SearchParamValue) {
    const normalizedValue = getStringParam(value);
    return normalizedValue || undefined;
}

function serializeValue(value: unknown) {
    if (Array.isArray(value)) {
        return value.join(",");
    }

    return String(value);
}

function shouldDeleteParam(key: keyof FilterValues, value: unknown) {
    if (value === undefined || value === null || value === "") return true;
    if (Array.isArray(value) && value.length === 0) return true;
    if (key === "sort" && value === DEFAULT_SORT) return true;
    if (key === "page" && Number(value) <= 1) return true;
    if (key === "perPage" && Number(value) === DEFAULT_PER_PAGE) return true;
    return false;
}
