import { ArrowRight } from "lucide-react";
import { Badge } from "@/shared/ui/badge";
import {
    CATALOG_BADGE_TEXT,
    CATALOG_DESCRIPTION,
    CATALOG_TECH_STACK,
    CATALOG_TITLE,
} from "@/shared/content/catalog-content";

export function CatalogPageHeader() {
    return (
        <section className="mb-8 space-y-5">
            <a
                className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm"
                href="https://github.com/iamchrisep/product-catalog-filter-engine"
                target="_blank"
            >
                <span className="h-2 w-2 rounded-full bg-primary" />
                {CATALOG_BADGE_TEXT}
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </a>

            <div className="space-y-3">
                <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
                    {CATALOG_TITLE}
                </h1>
                <p className="max-w-3xl text-base leading-7 text-muted-foreground md:text-lg whitespace-pre-line">
                    {CATALOG_DESCRIPTION}
                </p>
            </div>

            <div className="flex flex-wrap gap-2">
                {CATALOG_TECH_STACK.map((item) => (
                    <Badge
                        key={item}
                        variant="outline"
                        className="rounded-full px-3 py-1 font-medium"
                    >
                        {item}
                    </Badge>
                ))}
            </div>
        </section>
    );
}
