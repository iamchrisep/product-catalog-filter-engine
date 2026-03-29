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

const perPageNumber = z.preprocess((value) => {
  if (value === undefined || value === null || value === "") return 9;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 9;
}, z.union([z.literal(6), z.literal(9), z.literal(12), z.literal(18)]));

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
  perPage: perPageNumber.default(9),
});

export type FilterValues = z.infer<typeof filterSchema>;
