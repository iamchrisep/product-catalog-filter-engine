import type { DummyProduct, ProductCardItem } from "@/entities/product/model/types";

const STOCK_LABELS: ProductCardItem["stockLabel"][] = ["Out of Stock", "Low Stock", "In Stock"];

const FALLBACK_THUMBNAIL = "https://placehold.co/800x600/png?text=No+Image";

export function normalizeProduct(product: DummyProduct): ProductCardItem {
    return {
        id: product.id,
        title: product.title,
        description: product.description,
        category: product.category,
        price: product.price,
        rating: product.rating,
        stock: product.stock,
        stockLabel: getStockLabel(product.stock),
        brand: product.brand ?? "",
        thumbnail: product.thumbnail || FALLBACK_THUMBNAIL,
        tags: product.tags ?? [],
    };
}

export function normalizeProducts(products: DummyProduct[]) {
    return products.map(normalizeProduct);
}

function getStockLabel(stock: number): ProductCardItem["stockLabel"] {
    if (stock <= 0) return STOCK_LABELS[0];
    if (stock <= 10) return STOCK_LABELS[1];
    return STOCK_LABELS[2];
}
