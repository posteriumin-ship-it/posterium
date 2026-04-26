# Execute — Implement an approved plan step by step

Only run this after an implementation plan has been reviewed and approved.

## Rules

1. Work through the plan file-by-file, in the order listed.
2. After each significant change, state what was changed and why.
3. Do not silently edit files outside the plan.
4. Do not rewrite components that are listed under "Components to Preserve".
5. Do not change Serbian language copy unless the plan explicitly requires it.
6. Do not change route paths.
7. Do not add new dependencies unless the plan explicitly approved them.

## After each file edit

State:
- What file was changed
- What specifically changed (one line)
- Whether it matches the plan or if there was a deviation (and why)

## After all files are edited

Run validation:
```bash
npm run typecheck
npm run build
```

If typecheck or build fails:
- Report the exact error
- Fix only the error, do not expand the fix beyond what the error requires
- Re-run validation

## After validation passes

Run `/validate` to confirm the full quality check.

## Do not

- Commit changes without running `/commit` first
- Skip validation steps
- Add unplanned features during implementation ("while I'm in here...")
- Reformat files not in the plan
