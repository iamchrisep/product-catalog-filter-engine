import Link from "next/link";
import { X } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";
import { getActiveFilterItems } from "@/features/catalog-filters/model/active-filter-items";

type Props = {
    filters: FilterValues;
};

export function ActiveFilters({ filters }: Props) {
    const items = getActiveFilterItems(filters);

    if (!items.length) {
        return null;
    }

    return (
        <div className="flex flex-wrap gap-3">
            {items.map((item) => (
                <Badge
                    key={item.key}
                    variant="secondary"
                    className="rounded-full border border-border/70 bg-card px-4 py-2.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:border-primary/30 hover:bg-accent"
                >
                    <Link
                        scroll={false}
                        href={item.href}
                        className="inline-flex items-center gap-2.5"
                    >
                        <span>{item.label}</span>
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-background">
                            <X aria-hidden="true" className="h-4 w-4" />
                        </span>
                    </Link>
                </Badge>
            ))}
        </div>
    );
}
