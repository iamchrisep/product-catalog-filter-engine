import { Skeleton } from "@/shared/ui/skeleton";

export function LoadingState() {
    return (
        <div className="space-y-6">
            <div className="rounded-xl border p-6">
                <div className="grid gap-4 lg:grid-cols-2">
                    {Array.from({ length: 8 }).map((_, i) => (
                        <Skeleton key={i} className="h-10 w-full" />
                    ))}
                </div>
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <Skeleton className="h-10 w-full" />
                    <Skeleton className="h-10 w-full" />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                    <div key={i} className="space-y-3 rounded-xl border p-4">
                        <Skeleton className="aspect-[4/3] w-full rounded-lg" />
                        <Skeleton className="h-4 w-2/3" />
                        <Skeleton className="h-4 w-1/3" />
                        <Skeleton className="h-16 w-full" />
                    </div>
                ))}
            </div>
        </div>
    );
}
