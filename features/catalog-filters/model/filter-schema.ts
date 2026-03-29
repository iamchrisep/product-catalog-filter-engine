import { z } from "zod";

const optionalNumber = z.preprocess((value) => {
    if (value === undefined || value === null || value === "") return undefined;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
}, z.number().nonnegative().optional());

const optionalMinRating = z.preprocess((value) => {
    if (value === undefined || value === null || value === "") return undefined;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
}, z.number().int().min(1).max(5).optional());

const pageNumber = z.preprocess((value) => {
    if (value === undefined || value === null || value === "") return 1;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : 1;
}, z.number().int().min(1));

export const PER_PAGE_VALUES = [6, 9, 12, 18] as const;
export type PerPageValue = (typeof PER_PAGE_VALUES)[number];
const perPageNumber = z.preprocess(
    (value) => {
        if (value === undefined || value === null || value === "") return PER_PAGE_VALUES[1];
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : PER_PAGE_VALUES[1];
    },
    z.union([
        z.literal(PER_PAGE_VALUES[0]),
        z.literal(PER_PAGE_VALUES[1]),
        z.literal(PER_PAGE_VALUES[2]),
        z.literal(PER_PAGE_VALUES[3]),
    ])
);

const commaSeparatedArray = z.preprocess((value) => {
    if (value === undefined || value === null || value === "") return [];
    if (Array.isArray(value)) return value;
    if (typeof value !== "string") return [];
    return value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
}, z.array(z.string()).default([]));

export const filterSchema = z.object({
    q: z.string().optional().default(""),
    category: z.string().optional().default(""),
    stock: z.enum(["", "in-stock", "low-stock", "out-of-stock"]).optional().default(""),
    brands: commaSeparatedArray,
    minRating: optionalMinRating,
    priceFrom: optionalNumber,
    priceTo: optionalNumber,
    tags: commaSeparatedArray,
    sort: z
        .enum(["featured", "price-asc", "price-desc", "rating-desc", "title-asc"])
        .optional()
        .default("featured"),
    page: pageNumber.default(1),
    perPage: perPageNumber.default(PER_PAGE_VALUES[1]),
});

export type FilterValues = z.infer<typeof filterSchema>;
