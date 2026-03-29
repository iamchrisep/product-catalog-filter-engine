export function humanizeSlug(value: string) {
    return value
        .split("-")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");
}

export function formatCurrency(value: number) {
    return `$${value.toFixed(2)}`;
}

export function formatRatingLabel(value: number) {
    return `${value}★ & up`;
}
