# gSkillPacks (Next.js)

Public site for `gskillpacks.com`: an interactive skill packs catalog for `agentic-skills` workflows, packs, and GitHub proof data.

## Brand

- Public brand: **gSkillPacks**
- Domain: `gskillpacks.com`
- Product meaning: the packs of skills, workflows, and proof surfaces for the `agentic-skills` library.
- Naming rule: use **gSkillPacks** in public UI and documentation. Use `agentic-skills` only when referring to the underlying open-source repository or package family.

## Local development

Use Node.js 24 and pnpm 10.22.0 to reproduce the local checks. The catalog is committed, so browsing the library does not require a fresh import or access to the newsletter database.

```bash
pnpm install --frozen-lockfile
pnpm dev --hostname 127.0.0.1
```

Open [the local site](http://127.0.0.1:3000). Use a separate test database for newsletter integration work.

## Verify a change

```bash
pnpm check
pnpm exec playwright install chromium
pnpm test:e2e --workers=2
```

The first command runs TypeScript, Vitest and the production build. Install Chromium once per Playwright version. The browser tests start their own development server on port 3101. Run them after the build so that the two Next processes do not share output.

## Data Freshness

Imported data lives in `public/assets/` (`skills-data.js`, `github-proof-data.js`, and `skills-catalog/v1/*.json`). These files are committed and loaded at build time via `<Script strategy="beforeInteractive">`.

The source of truth is the versioned export contract in the public `agentic-skills` repository:

- `exports/skills-catalog/v1/catalog.json`
- `exports/skills-catalog/v1/proof.json`
- `exports/skills-catalog/v1/manifest.json`

Run `pnpm validate:data` to compare all six files with the public export. This needs Git and network access. Missing or changed files produce a nonzero exit without altering the checkout.

The importer defaults to the public GitHub repository and a pinned commit in [the import script](scripts/import-skills-catalog.mjs). It checks out only the three export files. To adopt another revision, change the default SHA there, then run the following commands and review the generated diff.

```bash
pnpm generate:data
pnpm validate:data
git diff --stat -- public/assets
```

For a one-off import, set `SKILLS_REPO_URL` and `SKILLS_REPO_REF` consistently for generation and validation. The source ref identifies the repository revision containing the export. The export's source commit may be earlier. Keep local paths and `WORKTREE` imports out of committed assets.

## Deployment

Vercel should build this repository directly with:

```bash
pnpm generate:data
pnpm build
```

Set `SKILLS_REPO_REF` to the approved `agentic-skills` tag or commit SHA for production deploys.

## Environment Variables

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL connection string for newsletter storage. |
| `NEWSLETTER_ADMIN_SECRET` | Shared secret for the `/admin/newsletter` auth gate. |
| `SKILLS_REPO_URL` | Git URL for the public `agentic-skills` source export. |
| `SKILLS_REPO_REF` | Tag, branch, or commit SHA to import. Prefer tags or SHAs for deploys. |

## Database

Newsletter subscribers are stored in Neon PostgreSQL. Migration SQL lives at `src/db/migrate.sql`.

## Relationship to `agentic-skills`

`agentic-skills` owns skill and pack source plus the public catalog export. This repository owns the website, its generated public assets, and its deployment contract.
