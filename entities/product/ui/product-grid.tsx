import { ProductCard } from "@/entities/product/ui/product-card";
import type { ProductCardItem } from "@/entities/product/model/types";

type Props = {
    products: ProductCardItem[];
};

export function ProductGrid({ products }: Props) {
    return (
        <section aria-label="Product results">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {products.map((product) => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
        </section>
    );
}
