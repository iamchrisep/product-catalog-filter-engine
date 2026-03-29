export function ErrorState() {
    return (
        <div className="surface p-8">
            <h2 className="text-xl font-semibold">Failed to load products</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
                The product catalog could not be loaded. Please try again later.
            </p>
        </div>
    );
}
