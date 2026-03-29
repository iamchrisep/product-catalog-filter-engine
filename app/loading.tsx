import { LoadingState } from "@/entities/product/ui/loading-state";

export default function Loading() {
    return (
        <main className="mx-auto max-w-7xl px-4 py-8 md:px-6">
            <header className="mb-8 space-y-3">
                <h1 className="text-3xl font-bold tracking-tight md:text-4xl">
                    Product Catalog Filter Engine
                </h1>
                <p className="max-w-2xl text-muted-foreground">
                    Loading products and preparing catalog filters...
                </p>
            </header>

            <LoadingState />
        </main>
    );
}
