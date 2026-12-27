# Releasing `@caredesk/tokens` and `@caredesk/ui`

Releases use Changesets and npm trusted publishing through GitHub Actions OIDC. Every version is published with provenance. No npm token belongs in GitHub secrets.

## Current state

- `0.0.0` of `@caredesk/tokens` and `@caredesk/ui` was published once to reserve the names. Both are deprecated and sit under the `bootstrap` tag. The bootstrap is done and must never be repeated.
- `latest` points at the deprecated `0.0.0` until the first supported release moves it.
- **Releases are prereleases for now.** `.changeset/pre.json` puts Changesets in prerelease mode with the `alpha` tag: versions publish as `0.x.y-alpha.n` under the `alpha` dist-tag. Exit prerelease mode (`npx changeset pre exit`) only for the first supported release, with Stanley's approval.
- `@caredesk/ui` has no source yet. Only `@caredesk/tokens` is published until it does.

## Normal flow

1. Add a Changeset (`npm run changeset`) to every pull request that changes a published package.
2. Merge the pull request with a merge commit once CI passes and an independent review of its exact head approves.
3. The `Publish` workflow opens or updates a `chore: release packages` pull request from the accumulated Changesets.
4. Audit that pull request (checks below), then merge it with a merge commit.
5. The `Publish` workflow runs again on `main`, runs the licence gate, builds, and publishes with `changeset publish` through OIDC.

Do not edit versions or changelogs by hand. Do not run `npm publish` or `changeset publish` locally.

## Trusted publisher setup (Stanley, once per package)

npm only lets a trusted publisher be added to a package that already exists, and a new trusted-publisher connection expires if no publish succeeds within 2 days. So add it only when the first release pull request for that package is ready to merge.

1. On npmjs.com, open the package settings and add a GitHub Actions trusted publisher:

   ```text
   Organization or user: caredeskdotafrica
   Repository:           ui
   Workflow filename:    publish.yml
   Environment:          leave blank
   ```

   The workflow filename is `publish.yml`, not `.github/workflows/publish.yml`. Values are case-sensitive.

2. Merge the release pull request and confirm the publish succeeds.
3. In the package's publishing access settings, choose "Require two-factor authentication and disallow tokens".

## Exact-candidate checks before merging a release pull request

Record the results on the release pull request. Any new commit on the candidate needs a fresh check and a fresh review.

- Each published package says `"license": "MIT"` and ships `LICENSE`; `npm run verify:package` lists it.
- The diff contains only version bumps, changelog entries, the consumed Changesets (the `pre.json` rewrite and the move into `.changeset/pre/`), and the matching version lines in `package-lock.json`.
- Versions and changelogs match the Changesets.
- `npm run verify:package` lists only `dist/`, `package.json`, `README.md`, `LICENSE` and `FONTS.md`. No tests, sources, configuration, credentials or font files.
- Typecheck, tests and build pass at the candidate commit.
- Each `package.json` `repository` points at `github.com/caredeskdotafrica/ui`, and `publishConfig` has `access: public` and `provenance: true`.
- The pull request head is current, mergeable and green, and an independent review approved that exact head.

## After merging

- Watch the `Publish` run to the end.
- Check on npm that the version exists under the intended tag and that its provenance links to this repository, `publish.yml` and the release commit.
- If publishing fails, keep the logs, fix the cause through a normal pull request, and do not add a token or publish from a laptop.