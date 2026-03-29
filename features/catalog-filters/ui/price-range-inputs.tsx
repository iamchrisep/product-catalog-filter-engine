"use client";

import {useEffect, useRef} from "react";
import {Input} from "@/shared/ui/input";
import {useFilterParams} from "@/features/catalog-filters/model/use-filter-params";

type Props = {
    priceFrom?: number;
    priceTo?: number;
    minPrice: number;
    maxPrice: number;
};

export function PriceRangeInputs({
                                     priceFrom,
                                     priceTo,
                                     minPrice,
                                     maxPrice,
                                 }: Props) {
    const {updateFilters} = useFilterParams();

    const fromRef = useRef<HTMLInputElement | null>(null);
    const toRef = useRef<HTMLInputElement | null>(null);
    const lastCommittedRef = useRef({
        priceFrom,
        priceTo,
    });

    useEffect(() => {
        if (fromRef.current) {
            const nextFrom = priceFrom !== undefined ? String(priceFrom) : "";
            if (fromRef.current.value !== nextFrom) {
                fromRef.current.value = nextFrom;
            }
        }

        if (toRef.current) {
            const nextTo = priceTo !== undefined ? String(priceTo) : "";
            if (toRef.current.value !== nextTo) {
                toRef.current.value = nextTo;
            }
        }

        lastCommittedRef.current = {
            priceFrom,
            priceTo,
        };
    }, [priceFrom, priceTo]);

    function commitValues() {
        const rawFrom = fromRef.current?.value.trim() ?? "";
        const rawTo = toRef.current?.value.trim() ?? "";

        const normalizedFrom = rawFrom === "" ? undefined : Number(rawFrom);
        const normalizedTo = rawTo === "" ? undefined : Number(rawTo);

        const safeFrom =
            normalizedFrom !== undefined && Number.isFinite(normalizedFrom)
                ? normalizedFrom
                : undefined;

        const safeTo =
            normalizedTo !== undefined && Number.isFinite(normalizedTo)
                ? normalizedTo
                : undefined;

        if (
            safeFrom === lastCommittedRef.current.priceFrom &&
            safeTo === lastCommittedRef.current.priceTo
        ) {
            return;
        }

        updateFilters({
            priceFrom: safeFrom,
            priceTo: safeTo,
        });

        lastCommittedRef.current = {
            priceFrom: safeFrom,
            priceTo: safeTo,
        };
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key !== "Enter") {
            return;
        }

        event.preventDefault();
        commitValues();
        event.currentTarget.blur();
    }

    return (
        <fieldset className="space-y-3">
            <legend className="text-sm font-medium text-foreground">Price Range</legend>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                    <label
                        htmlFor="price-from"
                        className="block text-sm text-muted-foreground"
                    >
                        From
                    </label>
                    <Input
                        ref={fromRef}
                        id="price-from"
                        type="number"
                        inputMode="decimal"
                        min={minPrice}
                        max={maxPrice}
                        placeholder={`Min $${minPrice}`}
                        defaultValue={priceFrom !== undefined ? String(priceFrom) : ""}
                        onBlur={commitValues}
                        onKeyDown={handleKeyDown}
                        className="h-11 rounded-xl border-border/70 bg-background shadow-sm"
                    />
                </div>

                <div className="space-y-2">
                    <label
                        htmlFor="price-to"
                        className="block text-sm text-muted-foreground"
                    >
                        To
                    </label>
                    <Input
                        ref={toRef}
                        id="price-to"
                        type="number"
                        inputMode="decimal"
                        min={minPrice}
                        max={maxPrice}
                        placeholder={`Max $${maxPrice}`}
                        defaultValue={priceTo !== undefined ? String(priceTo) : ""}
                        onBlur={commitValues}
                        onKeyDown={handleKeyDown}
                        className="h-11 rounded-xl border-border/70 bg-background shadow-sm"
                    />
                </div>
            </div>
        </fieldset>
    );
}