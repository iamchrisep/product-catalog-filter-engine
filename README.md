# Product Catalog Filter Engine

A faceted frontend demo built with Next.js, TypeScript, Tailwind CSS, shadcn/ui, Zod, and DummyJSON.

## Live Demo
Add your Vercel URL here after deployment.

## GitHub Repository
Add your GitHub repository URL here.

## What this project demonstrates

- fetching external product data from DummyJSON
- normalizing raw API data into a UI-friendly model
- URL-synced filter state
- debounced search
- faceted catalog browsing
- multi-select brands and tags
- dynamic brand options derived from the current filtered subset
- client-side sorting and pagination
- responsive product grid layout
- empty, loading, and error states
- accessibility-minded results updates and navigation

## Filters Included

- Search
- Category
- Stock status
- Brands (multi-select)
- Tags (multi-select)
- Minimum rating
- Price range
- Sort
- Items per page
- Pagination

## Nice Extras Included

- brand counts
- tag counts
- auto-normalized invalid price ranges
- working reset action in the empty state
- pagination ellipsis

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- shadcn/ui
- Zod
- pnpm
- DummyJSON

## Running locally

```bash
pnpm install
pnpm dev
```

## Data Source

This project uses the DummyJSON products endpoint as a source of sample e-commerce data.
