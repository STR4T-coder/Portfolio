# AGENTS.md

Single-page Astro portfolio. `README.md` covers local runs and deployment; this file covers the non-obvious repo details.

## Commands

- Install: `npm install` (CI uses `npm ci`)
- Dev: `npm run dev` — serves at `http://localhost:4321/Portfolio/`
- Build (the only project verification): `npm run build`; then `npm run preview`
- There is no test framework, lint script, or typecheck script. `astro check` is not installed; don't assume it works.
- Deploy is CI-only: push to `main` or run the **Deploy to GitHub Pages** workflow. There is no local deploy script.
- On Windows, if PowerShell blocks `npm.ps1` with an execution-policy error, use `npm.cmd run <script>`.

## Content model

- `src/config.ts` is the only source of site copy and project data. Components render it; edit the config, not the `.astro` files.
- Top-level config: `name`, `displayName`, `lastName`, `initials`, `title`, `description`, `accentColor`, `availability`, `location`, `intro`, `aboutMe[]`, `social`, `skills[]`, `projects[]`, `leadership`, `education`.
- Project shape: `{ name, subtitle, role, description, note, image, imageAlt, stack[], links[{ label, href }] }`.
- `social` supports `email`, `linkedin`, `twitter`, `github`, `facebook`, and `instagram`; empty strings are hidden.
- `.cursor/rules` comes from the upstream template and is stale on the config schema; trust `src/config.ts` and the components.

## Base path and assets

- `astro.config.mjs` sets `site: "https://str4t-coder.github.io"` and `base: "/Portfolio/"` for the GitHub Pages project site. Change these only if the deployed URL changes.
- Use `${import.meta.env.BASE_URL}` for public assets and links. Project images in config are written as `/images/...` and are prefixed by `withBase()` in `Projects.astro` only.
- Put images in `public/images/`. Project cards assume 16:9 screenshots (1280×720).
- If a public résumé is added later, link it with `BASE_URL`; keep private contact details off the site.

## Structure

- `src/pages/index.astro` composes Header, Hero, About, Projects, Skills, Leadership, and Footer.
- `Header.astro` owns the only client-side behavior (mobile nav toggle); the remaining sections are static.
- All components are `.astro` (no React/Vue). Styling is Tailwind CSS v4 via `@tailwindcss/vite` and `src/styles/global.css`.
- Fonts are Instrument Serif, Manrope, and IBM Plex Mono, loaded in `index.astro`.
- The accent color comes from `siteConfig.accentColor` through the `--accent` CSS variable.

## Deployment

- `.github/workflows/deploy.yml` uses the official Pages actions (`configure-pages`, `upload-pages-artifact`, `deploy-pages`) on pushes to `main` and manual dispatch.
- The repository's Pages source must be set to **GitHub Actions**. `dist/`, `.astro/`, and `node_modules/` are gitignored.
