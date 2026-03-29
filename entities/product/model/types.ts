export type DummyProduct = {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    availabilityStatus?: string;
    brand?: string;
    thumbnail?: string;
    tags?: string[];
};

export type StockFilter = "" | "in-stock" | "low-stock" | "out-of-stock";

export type SortOption = "featured" | "price-asc" | "price-desc" | "rating-desc" | "title-asc";

export type ProductCardItem = {
    id: number;
    title: string;
    description: string;
    category: string;
    price: number;
    rating: number;
    stock: number;
    stockLabel: "In Stock" | "Low Stock" | "Out of Stock";
    brand: string;
    thumbnail: string;
    tags: string[];
};
