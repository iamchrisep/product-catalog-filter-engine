"use client";

import {useEffect, useRef} from "react";
import {Search} from "lucide-react";
import {Input} from "@/shared/ui/input";
import {useFilterParams} from "@/features/catalog-filters/model/use-filter-params";

type Props = {
    defaultValue: string;
};

export function SearchInput({defaultValue}: Props) {
    const {updateFilters} = useFilterParams();
    const inputRef = useRef<HTMLInputElement | null>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const lastCommittedValueRef = useRef(defaultValue);

    useEffect(() => {
        const input = inputRef.current;
        if (!input) return;

        if (input.value !== defaultValue) {
            input.value = defaultValue;
        }

        lastCommittedValueRef.current = defaultValue;
    }, [defaultValue]);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
        };
    }, []);

    function handleChange() {
        const nextValue = inputRef.current?.value ?? "";

        if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
        }

        timeoutRef.current = setTimeout(() => {
            if (nextValue === lastCommittedValueRef.current) {
                return;
            }

            updateFilters({q: nextValue});
            lastCommittedValueRef.current = nextValue;
        }, 300);
    }

    return (
        <div className="space-y-2">
            <label
                htmlFor="search-products"
                className="block text-sm font-medium text-foreground"
            >
                Search catalog
            </label>

            <div className="relative">
                <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                />

                <Input
                    ref={inputRef}
                    id="search-products"
                    aria-label="Search products"
                    placeholder="Search by product name, brand, or tag"
                    defaultValue={defaultValue}
                    onChange={handleChange}
                    className="h-12 rounded-xl border-border/70 bg-background pl-11 shadow-sm focus-visible:ring-2 focus-visible:ring-primary/25"
                />
            </div>
        </div>
    );
}