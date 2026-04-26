# Create Rules — Regenerate or update CLAUDE.md from actual codebase

Use this command when CLAUDE.md is stale or after a major feature addition.

## Steps

1. Read the current CLAUDE.md
2. Read the current package.json
3. Scan app/ for new routes (look for page.tsx files)
4. Scan components/ for new component groups
5. Scan content/ and lib/ for new data structures
6. Check middleware.ts for any auth changes
7. Check .env.example for any new variables

## What to update

- Route map: add/remove routes that have changed
- File map: update if new significant files were added
- Commands: update if scripts changed in package.json
- Environment variables: update if new vars were added
- Key constraints: do NOT change brand/design/copy rules unless explicitly requested

## What NOT to change

- Brand color values
- Typography stack
- Serbian language policy
- Gate concept
- Owner/auth system design

## Output

Produce a diff of what changed in CLAUDE.md — do not regenerate it from scratch unless structure is fundamentally broken.
Always confirm the update with the user before writing.
