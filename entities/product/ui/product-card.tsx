import { Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { formatCurrency, humanizeSlug } from "@/entities/product/model/formatters";
import type { ProductCardItem } from "@/entities/product/model/types";

type Props = {
    product: ProductCardItem;
};

export function ProductCard({ product }: Props) {
    const visibleTags = product.tags.slice(0, 2);

    return (
        <Card className="group overflow-hidden rounded-[1.4rem] border border-border/70 bg-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(15,23,42,0.08)]">
            <div className="aspect-[4/3] overflow-hidden bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
            </div>

            <CardHeader className="space-y-3 p-5">
                <div className="flex flex-wrap gap-2">
                    <Badge
                        variant="outline"
                        className="rounded-full border-border/70 bg-background/80"
                    >
                        {humanizeSlug(product.category)}
                    </Badge>
                    <Badge variant="secondary" className="rounded-full">
                        {product.stockLabel}
                    </Badge>
                </div>

                <div className="space-y-1">
                    <CardTitle className="line-clamp-2 text-xl font-semibold leading-7">
                        {product.title}
                    </CardTitle>
                    {product.brand ? (
                        <p className="text-sm font-medium text-muted-foreground">{product.brand}</p>
                    ) : null}
                </div>
            </CardHeader>

            <CardContent className="space-y-4 p-5 pt-0">
                <p className="line-clamp-3 text-sm leading-6 text-muted-foreground">
                    {product.description}
                </p>

                {visibleTags.length ? (
                    <div className="flex flex-wrap gap-2">
                        {visibleTags.map((tag) => (
                            <Badge
                                key={tag}
                                variant="outline"
                                className="rounded-full border-border/70 bg-background font-normal"
                            >
                                #{humanizeSlug(tag)}
                            </Badge>
                        ))}
                    </div>
                ) : null}

                <div className="flex items-center justify-between border-t border-border/70 pt-4 text-sm">
                    <span className="text-lg font-semibold">{formatCurrency(product.price)}</span>

                    <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-secondary-foreground">
                        <Star aria-hidden="true" className="h-4 w-4 fill-current text-amber-500" />
                        {product.rating.toFixed(1)}
                    </span>
                </div>
            </CardContent>
        </Card>
    );
}
