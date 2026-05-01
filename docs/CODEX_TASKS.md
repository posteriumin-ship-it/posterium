# Codex Tasks

## Current goal

Prepare the Posterium project for a scalable product system that supports:

- diecast metal model cars
- buildable plastic car kits
- custom automotive posters
- supplier data comparison
- admin review workflow
- future product filtering and search

## Important rule

Do not start with UI.

Before implementing frontend filters, product pages, or admin screens, inspect the existing architecture and determine where product data, database logic, routes, and admin functionality should live.

## Phase 1 — Project inspection

Codex should inspect the project and report:

1. Current folder structure.
2. Current product data source, if it exists.
3. Current database/schema setup, if it exists.
4. Current admin system, if it exists.
5. Current product pages and routes.
6. Current filtering/search logic, if it exists.
7. Recommended implementation order.

Do not modify files during Phase 1.

## Phase 2 — Product architecture

Implement or propose a product data structure based on:

- docs/PRODUCT_TAXONOMY.md
- docs/PRODUCT_DATA_MODEL.md
- docs/SUPPLIER_SYNC_PLAN.md
- docs/ADMIN_REVIEW_WORKFLOW.md

Product structure must support both simple display and future supplier sync.

## Phase 3 — Filters

After the product schema is stable, implement filters for:

- product family
- product type
- model manufacturer
- vehicle brand
- vehicle type
- scale
- theme
- price range
- availability
- piece count for buildable models
- difficulty for buildable models

## Phase 4 — Supplier import

Start with CSV/Excel/manual import before full scraping.

The first implementation should support safe comparison between imported supplier data and existing Posterium products.

## Phase 5 — Supplier sync

Supplier sync should create reviewable changes only.

Do not automatically delete, publish, or overwrite live products.

## Phase 6 — Admin review

Create an admin workflow where supplier changes can be:

- approved
- rejected
- ignored
- mapped manually
- marked for manual review

## Definition of done

Before finishing a coding task, Codex should:

- list exact files changed
- explain why each file was changed
- run typecheck/build if available
- report errors honestly
- avoid unrelated redesigns
- avoid changing unrelated routes/pages/components