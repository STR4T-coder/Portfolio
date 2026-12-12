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

All site copy and project data live in `src/config.ts`. Components read from that file; do not edit component files for content changes.

- Project images go in `public/images/` and are referenced in `src/config.ts` as `/images/<file>`. The Projects component adds the `/Portfolio/` base path.
- Keep private contact details out of the site unless you explicitly intend to publish them.
- Replace `public/Mayne-Marasigan-Resume.pdf` only with a public copy. The original résumé is private.
- The GitHub calendar, public profile pins and all public repositories owned by `social.github` refresh on every build. GitHub Actions runs hourly at :27 UTC, on main pushes, or manually. Scheduled runs may be delayed; GitHub disables schedules after 60 days of repository inactivity. Re-enable in Actions if needed. Local builds use an authenticated GitHub CLI (`gh auth login`) or fall back to the public calendar. Featured project descriptions and screenshots are curated in `src/config.ts`.
- The page is composed in `src/pages/index.astro`: Hero, Projects, About, Skills, Leadership, and Footer. Skill groups link to projects with matching stack entries.

## Deploy

The workflow in `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`, and can also be run manually from the **Actions** tab.

For first-time setup, open **Settings → Pages** and set **Source** to **GitHub Actions**.
