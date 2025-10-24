# Repository Guidelines

## Project Structure & Module Organization
The site runs on Next.js 16 App Router. Application routes live in `app/`; long-form posts are grouped by year under `app/(post)/` with shared pieces in `app/(post)/components`. Core layout, header, footer, and analytics live alongside utilities such as `app/get-posts.ts` and `app/redis.ts`. Static assets stay in `public/`, reusable UI primitives sit in root-level `.tsx` files, and MDX rendering rules reside in `mdx-components.ts`. Geist font files are copied into `fonts/` by the post-install script.

## Build, Test, and Development Commands
Install dependencies with `bun install` (this also runs `fonts/init.mjs`). Use `bun run dev` for the local development server, `bun run build` to confirm the production bundle, and `bun run start` to serve the compiled app. Run `bun run update` when you need to refresh dependencies and clean caches.

## Coding Style & Naming Conventions
Follow the repository’s TypeScript-first approach with functional React 19 components. Keep components and files in PascalCase, route folders in kebab-case, and MDX content in the existing yearly folders. Format code with Prettier 3 defaults (`bunx prettier --write`) and rely on Tailwind 4 utility classes held in `app/globals.css`. Keep imports sorted logically and favor small, pure render functions.

## Testing Guidelines
There is no dedicated automated test suite yet, so every change must pass `bun run build` and manual verification in `bun run dev`. When you introduce data transforms or interactive UI, include minimal coverage using the tooling you add (e.g., Playwright or Vitest) and document how to run it in your PR. Snapshot or console-only tests are discouraged—prefer assertions that reflect user-visible behavior.

## Commit & Pull Request Guidelines
Match the existing history with short, imperative commit messages (`bypass bot protection`, `improve reval times`). Reference related discussions via `(#123)` when closing pull requests. Each PR should explain the change, list verification steps, and attach UI screenshots or recordings when visuals shift. Confirm environment variables such as `UPSTASH_REDIS_REST_TOKEN` are provided locally without being committed, and highlight any new configuration in the PR description.
