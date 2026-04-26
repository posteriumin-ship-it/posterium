# E2E Test Skill — Posterium manual and automated validation

This skill describes how to validate key user journeys in Posterium.

## Environment Requirements

Playwright is not currently installed in this project.
Until installed (`npm install -D @playwright/test`), all validation is **manual**.

To install Playwright:
```bash
npm install -D @playwright/test
npx playwright install
```

---

## Key Journeys to Validate

### 1. Gate — `/`
- [ ] Page loads without JavaScript errors
- [ ] Left half (Posteri) is visible with cream background
- [ ] Right half (Modeli) is visible with carbon background
- [ ] Wordmark is centered at top
- [ ] Hovering left half expands it
- [ ] Hovering right half expands it
- [ ] Clicking left navigates to `/posteri`
- [ ] Clicking right navigates to `/modeli`
- [ ] Reduced motion: transitions are suppressed
- [ ] Keyboard: Tab focuses each half, Enter activates

### 2. Poster World Landing — `/posteri`
- [ ] Page loads with PosterHeader
- [ ] Hero video loads or falls back to poster image
- [ ] Style section shows all 7 poster designs
- [ ] Each design card links to `/products/[slug]`
- [ ] CTA buttons link to `/get-started`
- [ ] Floating nav appears on scroll

### 3. Poster Start — `/get-started`
- [ ] Page loads with design grid
- [ ] Each design card is clickable and links to `/posteri/napravi?design=[slug]`
- [ ] "Custom" card links to `/posteri/napravi?design=custom`

### 4. Poster Order (Bridge) — `/posteri/napravi`
- [ ] Loads with or without `?design=` param
- [ ] When `?design=rising-sun` is passed, title references "Rising Sun"
- [ ] Primary CTA links to live Posterium site (external)
- [ ] "Change design" link goes back to `/get-started`

### 5. Poster Product Page — `/products/rising-sun`
- [ ] Page loads with product title "Rising Sun"
- [ ] Configurator shows product types (digital/physical)
- [ ] Material options visible for physical type
- [ ] Size options visible for physical type
- [ ] Hidden options (vinyl-framed) are not rendered
- [ ] Price updates based on selection
- [ ] Sticky add bar appears on scroll

### 6. Model World Landing — `/modeli`
- [ ] Page loads with ModelHeader
- [ ] Both categories (metalni, sklapanje) are visible with CTAs
- [ ] Featured models are shown
- [ ] Category CTAs link to `/modeli/metalni` and `/modeli/sklapanje`

### 7. Metal Model Listing — `/modeli/metalni`
- [ ] All METAL_MODELS are listed
- [ ] Availability badges are correct
- [ ] "available" models show "Pošalji upit" CTA
- [ ] "sold-out" models show "Bez komada" badge
- [ ] Each model card links to `/modeli/metalni/[slug]`

### 8. Kit Model Listing — `/modeli/sklapanje`
- [ ] All KIT_MODELS are listed
- [ ] Difficulty level and parts count are visible
- [ ] Kit-specific fields (buildFocus, paintProfile) are shown

### 9. Metal Model Product Page — `/modeli/metalni/porsche-911-gt3-rs-992`
- [ ] Page loads with product name
- [ ] Availability panel shows correct status
- [ ] Inquiry CTA links to `/modeli/upit/metalni/porsche-911-gt3-rs-992`
- [ ] Invalid slug → 404 page

### 10. Kit Model Product Page — `/modeli/sklapanje/tamiya-porsche-911-carrera-rs`
- [ ] Page loads with kit-specific fields (parts, difficulty, paint)
- [ ] Inquiry CTA links to `/modeli/upit/sklapanje/[slug]`

### 11. Model Inquiry Form — `/modeli/upit/metalni/porsche-911-gt3-rs-992`
- [ ] Form renders with correct product info
- [ ] Name and email are required fields
- [ ] Intent options are shown (3 options per availability state)
- [ ] Submitting empty form shows native validation
- [ ] Valid submission shows prepared message textarea
- [ ] Message is auto-copied to clipboard (when supported)
- [ ] "Otvori kontakt korak" button is shown after submission
- [ ] Invalid category/slug → 404 page

### 12. Owner Routes (auth check)
- [ ] GET `/owner` without credentials → 401 or 503
- [ ] GET `/owner/analytics` without credentials → 401 or 503
- [ ] Basic Auth with correct credentials → 200

### 13. Model Inquiry API — `/api/model-inquiries` (when DB configured)
- [ ] POST with valid payload → 200 `{ok: true, inquiryId: "..."}`
- [ ] POST with missing email → 400 `{ok: false, error: "Invalid inquiry payload."}`
- [ ] POST with unknown slug → 404 `{ok: false, error: "Product not found."}`
- [ ] POST when DB is not configured → 500 `{ok: false, error: "Owner database is not configured."}`

### 14. Analytics — tracking events do not crash page
- [ ] `/api/owner-events` unreachable → page still loads normally
- [ ] `sendBeacon` not supported → falls back to fetch, no crash

---

## Manual Validation Checklist (no Playwright)

For each release or major feature, run through journeys 1–14 manually in:
- Chrome desktop (1440px)
- Chrome mobile emulation (375px iPhone SE)
- Firefox (spot check journey 1, 6, 11)

Record any issues in `docs/qa-notes/YYYY-MM-DD.md`.

---

## Future Playwright Setup

When Playwright is installed, create `tests/` directory with:
```
tests/gate.spec.ts
tests/poster-world.spec.ts
tests/model-world.spec.ts
tests/inquiry.spec.ts
tests/owner-auth.spec.ts
```

Each test file should use `test.describe()` blocks matching the journeys above.
