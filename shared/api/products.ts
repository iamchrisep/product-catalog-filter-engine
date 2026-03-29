import "server-only";

import type { DummyProduct } from "@/entities/product/model/types";

type DummyProductsResponse = {
    products: DummyProduct[];
    total: number;
    skip: number;
    limit: number;
};

const PRODUCTS_URL =
    "https://dummyjson.com/products?limit=0&select=id,title,description,category,price,rating,stock,availabilityStatus,brand,thumbnail,tags";

export async function fetchProducts(): Promise<DummyProduct[]> {
    const res = await fetch(PRODUCTS_URL, {
        next: { revalidate: 3600 },
    });

    if (!res.ok) {
        throw new Error("Failed to fetch products");
    }

    const data = (await res.json()) as DummyProductsResponse;
    return data.products;
}
