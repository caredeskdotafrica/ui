# Agent guide

Read these first:

1. `kiro-workspace/steering/caredesk-workflow.md` in the workspace root: worktrees, atomic commits, PRs, merging.
2. `specs/AGENTS.md`, then the requirements and decision records for the area you touch.

## Rules for this repo

- **This repo is public.** Never commit or write in issues, PRs, comments or docs: customer or tenant names, prices, internal plans, infrastructure details, account IDs, secrets, or email addresses (the commit trailer is the one exception). Refer to "the Caredesk specs" without linking private repositories.
- Work in a worktree, from an issue. Never edit the main checkout or push to `main`. Merge with merge commits only.
- Light theme only. Caredesk apps have no dark mode.
- Never commit font files. Clash Display is licensed to Caredesk for its own use and may not be redistributed or modified. See `packages/tokens/FONTS.md`.
- Releases go through Changesets and `publish.yml` only. Never add an `NPM_TOKEN`, publish from a laptop, or rename `publish.yml`. `docs/RELEASING.md` is the procedure.
- The release licence gate requires `"license": "MIT"` and an MIT `LICENSE` file in each published package. Don't weaken or remove it.
- Pin GitHub Actions to full commit SHAs with a version comment.
- The development machine has about 4 GB of RAM. Don't run installs, builds or test suites there. Push and let CI run them.