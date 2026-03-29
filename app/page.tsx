import { deriveFilterOptions } from "@/entities/product/model/derived-options";
import { normalizeProducts } from "@/entities/product/model/normalizers";
import type { ProductCardItem } from "@/entities/product/model/types";
import { ErrorState } from "@/entities/product/ui/error-state";
import { fetchProducts } from "@/shared/api/products";
import { CATALOG_TITLE } from "@/shared/content/catalog-content";
import { CatalogPageClient } from "@/widgets/catalog-page/ui/catalog-page-client";

type StaticCatalogData =
    | {
          status: "success";
          products: ProductCardItem[];
          filterOptions: {
              categories: string[];
              minPrice: number;
              maxPrice: number;
          };
      }
    | {
          status: "error";
      };

export default async function HomePage() {
    const data = await loadStaticCatalogData();

    if (data.status === "error") {
        return (
            <main className="mx-auto max-w-7xl px-4 py-10 md:px-6 lg:py-14">
                <section className="mb-8 space-y-3">
                    <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">
                        {CATALOG_TITLE}
                    </h1>
                </section>
                <ErrorState />
            </main>
        );
    }

    return <CatalogPageClient products={data.products} filterOptions={data.filterOptions} />;
}

async function loadStaticCatalogData(): Promise<StaticCatalogData> {
    try {
        const rawProducts = await fetchProducts();
        const products = normalizeProducts(rawProducts);
        const filterOptions = deriveFilterOptions(products);

        return {
            status: "success",
            products,
            filterOptions,
        };
    } catch {
        return {
            status: "error",
        };
    }
}
