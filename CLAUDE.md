# CLAUDE.md

This repository's agent guidance lives in [`AGENTS.md`](./AGENTS.md). Read that file first; it is the current source of truth for commands, content model, base path handling, structure, and deployment.

Quick reference:

- Install: `npm install`; dev: `npm run dev` at <http://localhost:4321/Portfolio/>.
- Build verification: `npm run build`, then `npm run preview`.
- All site copy and project data live in `src/config.ts`.
- Static Astro site deployed to GitHub Pages under `/Portfolio/` by `.github/workflows/deploy.yml` on pushes to `main`.
- No test framework, lint script, or local deploy script exists.
