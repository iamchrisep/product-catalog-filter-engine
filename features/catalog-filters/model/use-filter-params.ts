"use client";

import { useCallback, useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";
import { createQueryString } from "@/features/catalog-filters/model/query-string";

export function useFilterParams() {
    const router = useRouter();
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const [isPending, startTransition] = useTransition();

    const updateFilters = useCallback(
        (updates: Partial<FilterValues>) => {
            const queryString = createQueryString(
                new URLSearchParams(searchParams.toString()),
                updates
            );

            startTransition(() => {
                router.replace(queryString ? `${pathname}?${queryString}` : pathname, {
                    scroll: false,
                });
            });
        },
        [pathname, router, searchParams]
    );

    const resetFilters = useCallback(() => {
        startTransition(() => {
            router.replace(pathname, { scroll: false });
        });
    }, [pathname, router]);

    return {
        isPending,
        searchParams,
        updateFilters,
        resetFilters,
    };
}
