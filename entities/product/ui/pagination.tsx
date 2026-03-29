import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/shared/ui/button";
import type { FilterValues } from "@/features/catalog-filters/model/filter-schema";
import { buildHrefFromFilters } from "@/features/catalog-filters/model/query-string";
import { cn } from "@/shared/lib/utils";

type Props = {
    currentPage: number;
    totalPages: number;
    filters: FilterValues;
    className?: string;
};

type PaginationItem = { type: "page"; value: number } | { type: "ellipsis"; value: string };

const RESULTS_ANCHOR = "catalog-results";

export function Pagination({ currentPage, totalPages, filters, className }: Props) {
    if (totalPages <= 1) return null;

    const items = getPaginationItems(currentPage, totalPages);
    const isFirstPage = currentPage <= 1;
    const isLastPage = currentPage >= totalPages;

    return (
        <nav
            aria-label="Pagination"
            className={cn(
                "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between",
                className
            )}
        >
            <div className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
            </div>

            <div className="flex flex-wrap items-center gap-2">
                {isFirstPage ? (
                    <Button
                        variant="outline"
                        size="sm"
                        disabled
                        aria-disabled="true"
                        className="rounded-xl border-border/70 bg-background shadow-sm"
                    >
                        <ChevronLeft className="mr-1 h-4 w-4" />
                        Previous
                    </Button>
                ) : (
                    <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-border/70 bg-background shadow-sm hover:border-primary/30 hover:bg-accent"
                    >
                        <Link
                            aria-label="Go to previous page"
                            href={buildPaginationHref(filters, currentPage - 1)}
                        >
                            <ChevronLeft className="mr-1 h-4 w-4" />
                            Previous
                        </Link>
                    </Button>
                )}

                {items.map((item) => {
                    if (item.type === "ellipsis") {
                        return (
                            <span
                                key={item.value}
                                aria-hidden="true"
                                className="px-2 text-sm text-muted-foreground"
                            >
                                ...
                            </span>
                        );
                    }

                    const page = item.value;
                    const isCurrent = page === currentPage;

                    return (
                        <Button
                            key={page}
                            asChild={!isCurrent}
                            size="sm"
                            variant={isCurrent ? "default" : "outline"}
                            aria-current={isCurrent ? "page" : undefined}
                            disabled={isCurrent}
                            className={
                                isCurrent
                                    ? "rounded-xl bg-primary text-primary-foreground shadow-sm hover:bg-primary/90"
                                    : "rounded-xl border-border/70 bg-background shadow-sm hover:border-primary/30 hover:bg-accent"
                            }
                        >
                            {isCurrent ? (
                                <span>{page}</span>
                            ) : (
                                <Link
                                    aria-label={`Go to page ${page}`}
                                    href={buildPaginationHref(filters, page)}
                                >
                                    {page}
                                </Link>
                            )}
                        </Button>
                    );
                })}

                {isLastPage ? (
                    <Button
                        variant="outline"
                        size="sm"
                        disabled
                        aria-disabled="true"
                        className="rounded-xl border-border/70 bg-background shadow-sm"
                    >
                        Next
                        <ChevronRight className="ml-1 h-4 w-4" />
                    </Button>
                ) : (
                    <Button
                        asChild
                        variant="outline"
                        size="sm"
                        className="rounded-xl border-border/70 bg-background shadow-sm hover:border-primary/30 hover:bg-accent"
                    >
                        <Link
                            aria-label="Go to next page"
                            href={buildPaginationHref(filters, currentPage + 1)}
                        >
                            Next
                            <ChevronRight className="ml-1 h-4 w-4" />
                        </Link>
                    </Button>
                )}
            </div>
        </nav>
    );
}

function buildPaginationHref(filters: FilterValues, page: number) {
    return `${buildHrefFromFilters(filters, { page })}#${RESULTS_ANCHOR}`;
}

function getPaginationItems(currentPage: number, totalPages: number): PaginationItem[] {
    const visiblePages = new Set<number>();

    visiblePages.add(1);
    visiblePages.add(totalPages);
    visiblePages.add(currentPage);

    if (currentPage - 1 >= 1) visiblePages.add(currentPage - 1);
    if (currentPage + 1 <= totalPages) visiblePages.add(currentPage + 1);

    const sortedPages = [...visiblePages].sort((a, b) => a - b);
    const items: PaginationItem[] = [];

    for (let i = 0; i < sortedPages.length; i++) {
        const current = sortedPages[i];
        const previous = sortedPages[i - 1];

        if (i > 0 && current - previous > 1) {
            items.push({
                type: "ellipsis",
                value: `ellipsis-${previous}-${current}`,
            });
        }

        items.push({
            type: "page",
            value: current,
        });
    }

    return items;
}
