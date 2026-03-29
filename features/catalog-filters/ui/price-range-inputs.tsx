"use client";

import { useEffect, useRef, useState } from "react";
import { Input } from "@/shared/ui/input";
import { useDebouncedValue } from "@/features/catalog-filters/model/use-debounced-value";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";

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
  const [fromValue, setFromValue] = useState(priceFrom ? String(priceFrom) : "");
  const [toValue, setToValue] = useState(priceTo ? String(priceTo) : "");

  const debouncedFrom = useDebouncedValue(fromValue, 300);
  const debouncedTo = useDebouncedValue(toValue, 300);

  const { updateFilters } = useFilterParams();

  const isFirstRender = useRef(true);
  const isSyncingFromUrl = useRef(false);
  const prevPriceFrom = useRef(priceFrom);
  const prevPriceTo = useRef(priceTo);

  useEffect(() => {
    const priceFromChanged = prevPriceFrom.current !== priceFrom;
    const priceToChanged = prevPriceTo.current !== priceTo;

    if (priceFromChanged || priceToChanged) {
      prevPriceFrom.current = priceFrom;
      prevPriceTo.current = priceTo;

      isSyncingFromUrl.current = true;
      setFromValue(priceFrom ? String(priceFrom) : "");
      setToValue(priceTo ? String(priceTo) : "");
    }
  }, [priceFrom, priceTo]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (debouncedFrom !== fromValue || debouncedTo !== toValue) {
      return;
    }

    if (isSyncingFromUrl.current) {
      isSyncingFromUrl.current = false;
      return;
    }

    const normalizedFrom = debouncedFrom ? Number(debouncedFrom) : undefined;
    const normalizedTo = debouncedTo ? Number(debouncedTo) : undefined;

    if (normalizedFrom === priceFrom && normalizedTo === priceTo) {
      return;
    }

    updateFilters({
      priceFrom: normalizedFrom,
      priceTo: normalizedTo,
    });
  }, [
    debouncedFrom,
    debouncedTo,
    fromValue,
    toValue,
    priceFrom,
    priceTo,
    updateFilters,
  ]);

  return (
    <fieldset className="space-y-3">
      <legend className="text-sm font-medium text-foreground">Price Range</legend>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="price-from" className="block text-sm text-muted-foreground">
            From
          </label>
          <Input
            id="price-from"
            type="number"
            inputMode="decimal"
            min={minPrice}
            max={maxPrice}
            placeholder={`Min $${minPrice}`}
            value={fromValue}
            onChange={(e) => setFromValue(e.target.value)}
            className="h-11 rounded-xl border-border/70 bg-background shadow-sm"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="price-to" className="block text-sm text-muted-foreground">
            To
          </label>
          <Input
            id="price-to"
            type="number"
            inputMode="decimal"
            min={minPrice}
            max={maxPrice}
            placeholder={`Max $${maxPrice}`}
            value={toValue}
            onChange={(e) => setToValue(e.target.value)}
            className="h-11 rounded-xl border-border/70 bg-background shadow-sm"
          />
        </div>
      </div>
    </fieldset>
  );
}
