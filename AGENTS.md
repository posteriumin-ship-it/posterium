# Posterium Project Instructions

## Project context

Current positioning note: Posterium public site is now focused on custom automotive posters. Model car catalog code is legacy/internal and should not be public-facing unless explicitly reactivated.

Posterium is an ecommerce platform for:
- custom automotive posters
- diecast metal car models
- buildable plastic car kits

The product system must support rich categorization, supplier synchronization, admin review, SEO-friendly product pages, and future expansion into larger model catalog workflows.

## Main product families

1. Custom posters
2. Diecast / metal model cars
3. Buildable / plastic car kits
4. Future vehicle-related products

## Critical rules

- Do not remove existing working functionality without explicit instruction.
- Do not redesign unrelated pages while working on product data or supplier sync.
- Do not auto-delete products when supplier data changes.
- Supplier sync must create reviewable changes first.
- Product matching must never rely only on SKU.
- Product matching must compare SKU, brand, manufacturer, scale, model name, year, color, and product type.
- All customer-facing Serbian content must use Serbian language.
- SEO title, SEO description, and handle should include scale when the product is a model car.
- Preserve Posterium brand tone: premium, clear, direct, automotive-focused.

## Important docs

Before working on product classification, supplier sync, filters, admin import, or product schema, read:

- docs/PRODUCT_TAXONOMY.md
- docs/PRODUCT_DATA_MODEL.md
- docs/SUPPLIER_SYNC_PLAN.md
- docs/ADMIN_REVIEW_WORKFLOW.md
- docs/CODEX_TASKS.md

## Verification

Before final response, run:
- npm run typecheck
- npm run build

If build fails, explain exactly why and what file caused the issue.


## Existing planning docs

- docs/poster-world-plan.md is only for the /posteri editorial poster landing page.
- Do not use docs/poster-world-plan.md when working on product taxonomy, model cars, supplier sync, filters, admin review, or catalog architecture.
- For product/category/supplier work, use:
  - docs/PRODUCT_TAXONOMY.md
  - docs/PRODUCT_DATA_MODEL.md
  - docs/SUPPLIER_SYNC_PLAN.md
  - docs/ADMIN_REVIEW_WORKFLOW.md
  - docs/CODEX_TASKS.md
