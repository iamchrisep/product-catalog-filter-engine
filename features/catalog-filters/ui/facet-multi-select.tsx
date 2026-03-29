"use client";

import { Button } from "@/shared/ui/button";
import type { FilterOptionCount } from "@/entities/product/model/filtering";

type Props = {
    legend: string;
    emptyMessage: string;
    availableOptions: FilterOptionCount[];
    selectedValues: string[];
    onToggle: (value: string) => void;
    formatLabel?: (value: string) => string;
};

type SelectableFilterOption = FilterOptionCount & {
    available: boolean;
};

export function FacetMultiSelect({
    legend,
    emptyMessage,
    availableOptions,
    selectedValues,
    onToggle,
    formatLabel = (value) => value,
}: Props) {
    const mergedOptions = mergeSelectedOptions(availableOptions, selectedValues);

    return (
        <fieldset className="space-y-2">
            <legend className="block text-sm font-medium text-foreground">{legend}</legend>
            <div className="max-h-44 overflow-auto rounded-2xl border border-border/70 bg-background/80 p-3 shadow-sm">
                <div className="flex flex-wrap gap-2">
                    {mergedOptions.length ? (
                        mergedOptions.map((option) => {
                            const isSelected = selectedValues.includes(option.value);

                            return (
                                <Button
                                    key={option.value}
                                    type="button"
                                    size="sm"
                                    variant={isSelected ? "default" : "outline"}
                                    onClick={() => onToggle(option.value)}
                                    className={
                                        isSelected
                                            ? "h-auto min-h-9 rounded-full bg-primary px-3 py-1.5 text-primary-foreground shadow-sm hover:bg-primary/90"
                                            : "h-auto min-h-9 rounded-full border-border/70 bg-card px-3 py-1.5 text-foreground hover:border-primary/30 hover:bg-accent"
                                    }
                                    aria-pressed={isSelected}
                                    disabled={!option.available && !isSelected}
                                >
                                    {formatLabel(option.value)} ({option.count})
                                </Button>
                            );
                        })
                    ) : (
                        <p className="text-sm text-muted-foreground">{emptyMessage}</p>
                    )}
                </div>
            </div>
        </fieldset>
    );
}

function mergeSelectedOptions(
    availableOptions: FilterOptionCount[],
    selectedValues: string[]
): SelectableFilterOption[] {
    const optionMap = new Map<string, SelectableFilterOption>();

    availableOptions.forEach((option) => {
        optionMap.set(option.value, { ...option, available: true });
    });

    selectedValues.forEach((value) => {
        if (!optionMap.has(value)) {
            optionMap.set(value, { value, count: 0, available: false });
        }
    });

    return [...optionMap.values()].sort((left, right) => left.value.localeCompare(right.value));
}
