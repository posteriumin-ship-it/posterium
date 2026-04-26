# Plan Feature — Create implementation plan before writing code

Run this after creating a PRD. Do not write any code until this plan is complete and reviewed.

## Inputs required

- The approved PRD (read it from `docs/prd/`)
- Current state of the files to be edited (prime if not yet done)

## Plan format

---

## Implementation Plan: [Feature Name]

### Files to Edit
List every file that will change, with a one-line description of the change.

```
app/[route]/page.tsx          — add X, change Y
components/[world]/[Component].tsx  — new component or edit
lib/[file].ts                 — new helper or type
content/[file].ts             — new content entry
```

### New Files to Create
List only if genuinely new files are needed.

### Components to Preserve
List components that must NOT be changed even if they are nearby.

### Data Flow Changes
How does data flow from content/DB to page to user?
- Server components that fetch data
- Props passed down to client components
- Analytics events and where they fire

### Expected Visual Behavior
Describe the expected UI without referencing wire frames.
- What does the user see on page load?
- What changes on interaction?
- What does reduced motion look like?
- What does the mobile layout look like?

### Testing Checklist
- [ ] `npm run typecheck` passes
- [ ] `npm run build` passes
- [ ] Route loads in browser
- [ ] Mobile layout at 375px looks correct
- [ ] Analytics event fires
- [ ] notFound() works for invalid slugs (if dynamic route)
- [ ] DB absent — page still loads (degrades gracefully)

### Potential Risks
What could go wrong?
- Server/client boundary violations?
- Missing `"use client"` directive?
- Route param not awaited?
- Analytics crash?
- DB schema migration needed?

### Explicit Non-Goals
What is out of scope for this implementation?
(Copy from PRD non-goals section)

---

Review this plan with the user before running `/execute`.
