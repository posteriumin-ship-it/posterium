# Supplier Sync Plan

## Goal

Create a supplier checking system that compares Posterium products with supplier data and produces reviewable change suggestions.

## Supplier input types

The system should support these sources in this order:

1. Supplier API
2. Supplier CSV/XML/feed
3. Uploaded Excel/CSV file
4. Public supplier product/category pages
5. Manual URL list

## Sync must detect

- new supplier products
- missing supplier products
- changed price
- changed stock status
- changed title
- changed images
- changed SKU
- possible duplicate products
- possible mismatches

## Matching rules

Never match only by SKU.

Use weighted matching:
- original supplier SKU
- cleaned SKU
- model manufacturer
- vehicle brand
- vehicle model
- scale
- color
- year
- product type
- supplier URL

## Safe behavior

- Never auto-delete products.
- Never publish new products automatically.
- Never overwrite title, description, SEO, or images without admin approval.
- Create supplier change records first.
- Admin must approve, reject, or ignore each change.

## Product statuses

- active
- draft
- archived
- unavailable
- missing_from_supplier
- supplier_review_required

## Admin actions

- approve new product as draft
- update price
- update stock
- replace image
- mark as unavailable
- ignore supplier change
- merge duplicate
- manually map supplier product to existing product
