# Validate — Final quality check before shipping

Run this after `/execute` completes and before running `/commit`.

## Automated checks

```bash
npm run typecheck
npm run build
```

Both must pass with zero errors. If either fails, fix before proceeding.

## Route smoke test

Verify these routes compile and are in the build output:
- `/` — Gate (static)
- `/posteri` — Poster landing (static)
- `/get-started` — Poster start (static)
- `/products/rising-sun` — Poster product (static)
- `/modeli` — Model landing (dynamic)
- `/modeli/metalni` — Metal listing (dynamic)
- `/modeli/sklapanje` — Kit listing (dynamic)
- `/modeli/metalni/porsche-911-gt3-rs-992` — Metal product (dynamic)
- `/modeli/upit/metalni/porsche-911-gt3-rs-992` — Inquiry (dynamic)
- `/owner` — Owner dashboard (dynamic, auth protected)

## Server/client boundary check

For any new or edited component, confirm:
- `"use client"` is present if the component uses: `useState`, `useEffect`, `useRef`, `useRouter`, `usePathname`, `window`, `navigator`, `document`, `sessionStorage`
- No `"use client"` component is imported directly from a server component (must be via props or composition)

## API route check

For any new or edited API route:
- Returns `NextResponse.json({ok: false}, {status: 400})` for invalid payloads
- Returns `NextResponse.json({ok: false}, {status: 500})` for unhandled errors
- Does not expose raw DB errors to the client
- DB absence is handled (SQL client is null-checked)

## Owner/auth check

- `/owner` returns 401 or 503 without credentials (never 200)
- No owner data is exposed in any public route

## Analytics check

- Any new `TrackedPageView`, `TrackedLink`, or `TrackedAnchor` has a non-empty `surface` prop
- `recordClientEvent` is never called in a server component or server action
- Analytics failures do not crash the page

## Design/brand check

- No new colors introduced that aren't in `app/globals.css @theme`
- No Serbian copy changed unintentionally
- No gate concept removed or bypassed
- No new heavy libraries added to `package.json`

## Mobile check (manual, if UI changed)

At 375px viewport:
- No horizontal scroll
- CTA buttons have minimum 44px tap target
- Text is readable (no overflow)
- Sticky headers behave correctly
