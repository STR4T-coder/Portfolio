# Mayne Russel A. Marasigan — Portfolio

A static portfolio for Mayne Russel A. Marasigan, an Information Technology student at Leyte Normal University. Built with Astro and Tailwind CSS and deployed to GitHub Pages.

- Live site: <https://str4t-coder.github.io/Portfolio/>
- Repository: <https://github.com/STR4T-coder/Portfolio>

## Run locally

```bash
npm install
npm run dev
```

Open <http://localhost:4321/Portfolio/>. The site uses `base: "/Portfolio/"`, so the local dev URL includes that path.

## Build and preview

```bash
npm run build
npm run preview
```

The production preview is served at <http://localhost:4321/Portfolio/>.

## Update the content

Edit `src/config.ts` for profile copy, local project overrides, and approved manual projects.

- Project images go in `public/images/` and are referenced in `src/config.ts` as `/images/<file>`. The Projects component adds the `/Portfolio/` base path.
- Keep private contact details out of the site unless you explicitly intend to publish them.
- Replace `public/Mayne-Marasigan-Resume.pdf` only with a public copy. The original résumé is private.
- The calendar, pins and owned public repos sync hourly at :27 UTC, on main pushes, or manually. GitHub may delay scheduled runs or disable them after 60 days of repository inactivity. Re-enable in Actions if needed.
- The page is composed in `src/pages/index.astro`: Hero, Projects, About, Skills, Leadership, and Footer. Skill groups link to projects with matching stack entries.

## Feature a project from GitHub

Set the public repository's **About → Description** and **Website** (use a direct public HTTPS address), then pin it on your GitHub profile. Unpin to remove it from Featured Projects. Owned public repositories remain in the repository list. The profile README and portfolio itself are excluded from featured cards via `sync.skip`. Atenza uses `alwaysFeature: true` while public and shows a sample check-in simulation.

Descriptions use the project's `portfolio.json`, then a local override, GitHub description, README introduction, or fallback. New project stacks use languages, topics and recognized package.json dependencies. The optional `portfolio.json` belongs at the **root of the featured repository**, on its default branch. Example:

```json
{
  "title": "BidPilot Labs",
  "preview": "/app/",
  "role": "Solo project",
  "status": "Prototype",
  "mockData": true
}
```

Optional fields include `description`, `stack` (array), and `imageAlt`. `preview` is a path on the Website's origin; use `false` to disable capture. Use only public pages safe to show on your portfolio. Playwright captures 1280×720 WebP previews daily or on a new push or URL. Failed captures fall back to the same URL's cached image, a local screenshot, or a generated project card. The Actions cache may expire.

For a local refresh use `gh auth login`, `npm run sync`, `npm run screenshots`, then `npm run build`. Windows uses Edge; elsewhere install Chromium with `npx playwright install chromium`. The local snapshot in `.portfolio/profile.json` is reused until refreshed; rerun sync after editing project overrides. CI uses the automatic GitHub token for sync only.

### Project pages and sharing

The build generates `/Portfolio/projects/<slug>/`, `/Portfolio/share/<slug>.png`, and `/Portfolio/sitemap.xml`. New pins use `owner--repository` in lowercase. Unpinning removes the generated page. Share the project URL, not the PNG.

For case studies, use README headings `## Problem` and `## How it works` with a short introductory paragraph, or set `problem` and `solution` in `portfolio.json`. Personal contribution text comes from local entries or the `contribution` field in your own repository. Public project dates reflect the last repository push.

## Deploy

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`, and can also be run manually from the **Actions** tab.

For first-time setup, open **Settings → Pages** and set **Source** to **GitHub Actions**.
