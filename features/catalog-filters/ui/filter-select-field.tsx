"use client";

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/shared/ui/select";
import type {SelectOption} from "@/features/catalog-filters/model/filter-config";

type PrimitiveValue = string | number;

type Props<T extends PrimitiveValue> = {
    id: string;
    label: string;
    ariaLabel: string;
    value: T | "";
    options: readonly SelectOption<T>[];
    placeholder: string;
    emptyOptionLabel?: string;
    onChange: (value: T | "") => void;
    className?: string;
};

const EMPTY_OPTION_VALUE = "__all__";

export function FilterSelectField<T extends PrimitiveValue>({
                                                                id,
                                                                label,
                                                                ariaLabel,
                                                                value,
                                                                options,
                                                                placeholder,
                                                                emptyOptionLabel,
                                                                onChange,
                                                                className,
                                                            }: Props<T>) {
    const normalizedValue = value === "" ? EMPTY_OPTION_VALUE : String(value);

    const normalizedOptions = emptyOptionLabel
        ? options.filter((option) => String(option.value) !== "")
        : options;

    return (
        <div className="space-y-2">
            <label htmlFor={id} className="block text-sm font-medium text-foreground">
                {label}
            </label>

            <Select
                value={normalizedValue}
                onValueChange={(nextValue) => {
                    if (nextValue === EMPTY_OPTION_VALUE) {
                        onChange("");
                        return;
                    }

                    const matchedOption = normalizedOptions.find(
                        (option) => String(option.value) === nextValue
                    );

                    if (matchedOption) {
                        onChange(matchedOption.value);
                    }
                }}
            >
                <SelectTrigger
                    id={id}
                    aria-label={ariaLabel}
                    className={[
                        "h-11 w-full rounded-xl border-border/70 bg-background shadow-sm",
                        className,
                    ]
                        .filter(Boolean)
                        .join(" ")}
                >
                    <SelectValue placeholder={placeholder}/>
                </SelectTrigger>

                <SelectContent className="rounded-xl border-border/70 shadow-lg">
                    {emptyOptionLabel ? (
                        <SelectItem value={EMPTY_OPTION_VALUE}>{emptyOptionLabel}</SelectItem>
                    ) : null}

                    {normalizedOptions.map((option) => (
                        <SelectItem key={String(option.value)} value={String(option.value)}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}