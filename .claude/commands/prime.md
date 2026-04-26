# Prime — Read project before coding

Read these files in order to build a complete mental model of the current codebase state before writing any code.

## Step 1 — Structure

```
Read: package.json
Read: CLAUDE.md
Read: app/globals.css
Read: tsconfig.json
```

## Step 2 — Root shell

```
Read: app/layout.tsx
Read: app/page.tsx
Read: middleware.ts
```

## Step 3 — Poster World

```
Read: lib/poster-start.ts
Read: components/poster-world/home/assets.ts
Read: components/poster-world/home/content.ts
Read: app/posteri/page.tsx
Read: app/posteri/layout.tsx
Read: app/products/[slug]/page.tsx
```

## Step 4 — Model World

```
Read: content/models.ts
Read: app/modeli/page.tsx
Read: app/modeli/layout.tsx
Read: app/modeli/metalni/[slug]/page.tsx
Read: app/modeli/upit/[category]/[slug]/page.tsx
```

## Step 5 — Data / Owner / Analytics

```
Read: lib/owner/db.ts
Read: lib/owner/queries.ts
Read: lib/owner/products.ts
Read: lib/analytics/client.ts
Read: lib/model-inquiry.ts
Read: app/api/model-inquiries/route.ts
Read: app/api/owner-events/route.ts
```

## Step 6 — Summarize before proceeding

After reading, summarize:
1. Current state of each product world
2. Which routes are static vs dynamic
3. Whether DB is configured in the current env
4. What the next logical area of work is
5. Any potential conflicts with the current task

Do not write any code until this summary is complete and the current task is clearly scoped.
