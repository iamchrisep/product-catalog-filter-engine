import type { SearchParams } from "@/shared/types/search-params";

export async function resolveSearchParams(
    searchParams?: Promise<SearchParams> | SearchParams
): Promise<SearchParams> {
    if (!searchParams) {
        return {};
    }

    return "then" in searchParams ? await searchParams : searchParams;
}
