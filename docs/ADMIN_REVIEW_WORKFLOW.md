# Admin Review Workflow

## Goal

The supplier sync system must never directly publish, delete, or overwrite important product data without admin approval.

All supplier changes should first become reviewable suggestions.

## Supplier change types

The system should detect and store these change types:

- new_product_found
- product_missing_from_supplier
- price_changed
- stock_changed
- title_changed
- image_changed
- sku_changed
- possible_duplicate
- possible_mismatch
- manual_review_required

## Review statuses

Each supplier change should have one of these statuses:

- pending
- approved
- rejected
- ignored
- resolved

## Admin actions

For each supplier change, the admin should be able to:

- approve change
- reject change
- ignore change
- map supplier product to existing product
- create new product as draft
- update price
- update stock status
- mark product as unavailable
- flag product for manual review
- merge duplicate products

## Safe product behavior

Products must never be automatically deleted.

If a product disappears from the supplier source, mark it as:

- supplier_status: missing_from_supplier
- availability: unavailable
- admin_review_required: true

The product should remain in the database.

## New products

When a new product is found from supplier data:

- do not publish automatically
- create a draft suggestion
- require admin approval
- require manual review of title, description, SEO, images, price, SKU, and category

## Price changes

When supplier price changes:

- store old price
- store new price
- calculate difference
- show percentage change
- require approval before updating live product price

## Stock changes

When stock changes:

- show previous stock status
- show new stock status
- allow admin to approve update

## Duplicate handling

If multiple products have similar SKU, title, brand, scale, color, or year, do not auto-merge.

Create a possible_duplicate review item.

Admin must manually decide whether to:

- keep both
- merge products
- edit SKU
- mark one as incorrect
- map supplier product manually

## Matching confidence

Supplier matching should use confidence levels:

- high
- medium
- low
- manual_review_required

Low-confidence matches must never update live products automatically.
