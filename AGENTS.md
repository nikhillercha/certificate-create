# AGENTS.md

Instructions for AI coding agents working in this project.

## Project

AI-Certificate-Generator is a Next.js application for creating certificates.

## Development Conventions

- Use Next.js App Router conventions and TypeScript strict mode.
- Keep server components as the default and use client components only for interactivity.
- Use Tailwind CSS for styling and keep shared components under `components/` when introduced.
- Validate user-provided and external input at the boundary, returning clear user-facing errors.
- Keep changes focused, avoid unused code, and test pure logic with assertable edge cases.

## Commands

- Dev server: `npm run dev` (http://localhost:3000)
- Build: `npm run build`
- Production server: `npm run start`
- Lint: `npm run lint`
- Test: `npm test`
- Test watch: `npm run test:watch`

Unit tests use Vitest and live next to the source they cover. Keep tests focused
on pure logic with assertable inputs and outputs; use browser and build checks
for UI and integration behavior.

There is no `verify` command or GitHub workflow configured yet. CI is optional and
can be added when the project needs automatic GitHub checks.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
