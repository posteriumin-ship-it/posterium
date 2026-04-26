# Create PRD — Product Requirements Document for new Posterium features

Use this command before starting any new feature implementation.

## Template

Fill out each section completely. Do not leave sections empty.

---

## PRD: [Feature Name]

**Date:** YYYY-MM-DD  
**Requested by:** [owner / dev / design]  
**Status:** Draft

### Target Route / Page
Which route(s) does this feature affect?
- Primary route: `/[route]`
- Related routes: `/[...]`

### Business Purpose
What problem does this solve for the Posterium business?
- Is this for poster world, model world, or shared?
- Does it affect customer conversion?
- Does it affect owner/admin workflow?

### UX Goal
What should a user be able to do after this feature ships?
- One-sentence user story: "As a [user], I can [action] so that [outcome]."
- What currently fails or is missing?

### Mobile / Desktop Behavior
- Mobile (375px): describe expected layout and interaction
- Tablet (768px): any specific changes?
- Desktop (1440px): primary design target?
- Reduced motion: any animation that needs a fallback?

### Data Requirements
- New content needed: yes/no — where does it live? (`content/`, `lib/`, DB)
- New DB table or column: yes/no — describe migration
- New env variable: yes/no — add to .env.example
- Product slugs or IDs affected: list them

### SEO Impact
- New page: needs `metadata` export with `title` and `description`
- Existing page: does metadata need to change?
- New route that should not be indexed: add `robots: { index: false }` to metadata

### Analytics Events
Which `OwnerEventName` events should fire and from which surface?
- `page_view` — from which surface?
- `product_view` — for which product?
- `handoff_click` — from which CTA?
- New event needed: yes/no — add to `OwnerEventName` type

### Validation Plan
How will we verify the feature works correctly?
- [ ] `npm run typecheck` passes
- [ ] `npm run build` passes
- [ ] Manual route test on desktop
- [ ] Manual route test on mobile (375px)
- [ ] Analytics event fires in owner dashboard
- [ ] No console errors
- [ ] Serbian copy is correct
- [ ] notFound() fires for invalid slugs

### Rollback Risk
- What breaks if this is reverted?
- Does it touch the DB schema?
- Does it affect existing product slugs or inquiry routes?

### Non-Goals
Explicitly list what this feature does NOT include to prevent scope creep.

---

Save this PRD to `docs/prd/YYYY-MM-DD-[feature-name].md` before starting implementation.
Then run `/plan-feature` to create the implementation plan.
