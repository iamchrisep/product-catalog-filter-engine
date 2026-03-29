import type { ProductCardItem } from "@/entities/product/model/types";

export function deriveFilterOptions(products: ProductCardItem[]) {
    const prices = products.map((product) => product.price);

    return {
        categories: getUniqueSortedValues(products.map((product) => product.category)),
        minPrice: Math.floor(Math.min(...prices)),
        maxPrice: Math.ceil(Math.max(...prices)),
    };
}

function getUniqueSortedValues(values: string[]) {
    return [...new Set(values)].sort((left, right) => left.localeCompare(right));
}
