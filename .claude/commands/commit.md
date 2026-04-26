# Commit — Inspect changes and suggest a commit message

Run this after `/validate` passes and you are ready to commit.

## Steps

1. Run `git diff --stat` to see which files changed
2. Run `git diff` to read the actual changes
3. Summarize the changes in plain language:
   - What was added/changed/removed
   - Which product world it affects (poster / model / shared / owner / config)
   - Whether it is a bug fix, feature, content update, or config change

4. Suggest a commit message using this format:
   ```
   [scope]: short imperative description

   Optional: one or two lines of additional context if needed.
   ```

   Scope examples: `posteri`, `modeli`, `owner`, `analytics`, `config`, `docs`, `fix`

5. Ask the user to confirm before committing.

## Do not

- Run `git commit` automatically without confirmation
- Use `--no-verify` or any flag that skips hooks
- Include `.env*` files in the staged commit
- Stage unrelated files

## Example commit messages

```
config: add CLAUDE.md, commands, and updated .gitignore

feat(modeli): add TrackedPageView to model world layout

fix(api): add email format validation to model inquiries endpoint

docs: update README with current project state and env vars
```
