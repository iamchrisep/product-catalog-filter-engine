"use client";

import { useEffect, useRef, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/shared/ui/input";
import { useDebouncedValue } from "@/features/catalog-filters/model/use-debounced-value";
import { useFilterParams } from "@/features/catalog-filters/model/use-filter-params";

type Props = {
  defaultValue: string;
};

export function SearchInput({ defaultValue }: Props) {
  const [value, setValue] = useState(defaultValue);
  const debouncedValue = useDebouncedValue(value, 300);
  const { updateFilters } = useFilterParams();

  const isFirstRender = useRef(true);
  const isSyncingFromUrl = useRef(false);
  const prevDefaultValue = useRef(defaultValue);

  useEffect(() => {
    if (prevDefaultValue.current !== defaultValue) {
      prevDefaultValue.current = defaultValue;
      isSyncingFromUrl.current = true;
      setValue(defaultValue);
    }
  }, [defaultValue]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    if (debouncedValue !== value) {
      return;
    }

    if (isSyncingFromUrl.current) {
      isSyncingFromUrl.current = false;
      return;
    }

    if (debouncedValue === defaultValue) {
      return;
    }

    updateFilters({ q: debouncedValue });
  }, [debouncedValue, value, defaultValue, updateFilters]);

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
          id="search-products"
          aria-label="Search products"
          placeholder="Search by product name, brand, or tag"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          className="h-12 rounded-xl border-border/70 bg-background pl-11 shadow-sm focus-visible:ring-2 focus-visible:ring-primary/25"
        />
      </div>
    </div>
  );
}
