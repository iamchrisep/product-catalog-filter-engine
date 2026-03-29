import { SearchInput } from "@/features/catalog-filters/ui/search-input";

type Props = {
    value: string;
};

export function CatalogSearchBar({ value }: Props) {
    return (
        <section className="mb-6">
            <div className="surface p-4 md:p-5">
                <SearchInput defaultValue={value} />
            </div>
        </section>
    );
}
