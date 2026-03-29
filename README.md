# Product Catalog Filter Engine

A frontend-focused e-commerce catalog demo built with **Next.js**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, and **Zod**.

The project demonstrates a faceted product listing experience with **URL-synced filters**, **client-side catalog state**, and a structure designed to stay maintainable as the UI grows.

## Live Demo

[View the live project](https://iamchrisep.github.io/product-catalog-filter-engine/)

## Repository

[GitHub Repository](https://github.com/iamchrisep/product-catalog-filter-engine)

## Overview

This project was built to showcase practical frontend architecture for a product catalog interface:

- URL-driven filtering and pagination
- client-side query state management
- reusable filter UI
- normalized product data
- static deployment on GitHub Pages
- maintainable project structure grouped by feature and domain

It is intentionally focused on **frontend architecture, state handling, and UX details**, rather than backend complexity.

## What this project demonstrates

- fetching external product data from DummyJSON
- normalizing raw API data into a UI-friendly product model
- URL-synced filter state
- debounced search
- faceted catalog browsing
- multi-select brands and tags
- dynamic facet options based on the currently filtered subset
- client-side sorting and pagination
- responsive product grid layout
- empty and error states
- reset flows and filter chip interactions
- accessibility-minded navigation and state updates

## Filters included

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

## Extra UX details

- brand counts
- tag counts
- pagination ellipsis
- active filter chips
- clear-all actions in multiple relevant places
- normalization of invalid price ranges
- apply-on-blur / apply-on-Enter behavior for price inputs
- scroll preservation for filter changes
- scroll-to-results behavior for pagination

## Tech stack

- **Next.js**
- **React**
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui**
- **Zod**
- **pnpm**
- **DummyJSON**

## Why this implementation

### URL-synced filters

The filter state is reflected in the URL so the catalog remains:

- shareable
- reload-safe
- bookmarkable
- easier to reason about than isolated local state

### Client-side filtering

The final deployment target is **GitHub Pages**, which requires a static build.  
Because of that, query-driven catalog behavior was moved to the client while keeping the page itself statically deployable.

This makes the project a good example of building a rich interactive UI within static hosting constraints.

### Data normalization

The raw API response is normalized before being used by the UI.  
This keeps rendering components simpler and avoids coupling the interface directly to backend response shape.

### Structured architecture

The codebase is grouped by responsibility:

- `app/` — application entry
- `widgets/` — page-level composition
- `features/` — filter behavior and query-state logic
- `entities/` — product-related domain logic and UI
- `shared/` — shared primitives, utilities, and content

This structure was chosen to keep UI concerns, domain logic, and shared building blocks clearly separated.

## Trade-offs

This project is intentionally optimized for a **frontend demo / portfolio use case**, not for a large production catalog.

### Chosen trade-offs

- **Client-side filtering** is perfectly fine for a relatively small dataset, but would not be ideal for very large catalogs.
- **Static export** was chosen to make deployment simple and reliable on GitHub Pages.
- **Price range updates** are applied on blur / Enter instead of on every keystroke to avoid noisy rerenders and improve UX.
- No server-side search or indexing was added, because the goal here is to demonstrate frontend architecture and UI behavior under static hosting constraints.

If this were expanded into a production application, likely next steps would include:

- server-side filtering for larger datasets
- caching and API abstraction
- automated tests
- better mobile filter ergonomics
- analytics and performance monitoring

## Project structure

```text
app/        # Next.js app entry
widgets/    # page-level composition
features/   # filter behavior and query state
entities/   # product domain logic and product UI
shared/     # shared UI primitives, utilities, content, and API helpers
```

## Running locally

```bash
pnpm install
pnpm dev
```

To create a production build:

```bash
pnpm build
```

## Data source

This project uses the **DummyJSON products endpoint** as a source of sample e-commerce data.

## Notes

This project was built as a portfolio piece to demonstrate frontend problem-solving around:

- faceted navigation
- query-driven UI state
- static deployment constraints
- reusable component design
- maintainable code organization
