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

There is no test command configured yet, so automated testing is not currently a
gate. Add a test runner deliberately before treating tests as required.

There is no `verify` command or GitHub workflow configured yet. CI is optional and
can be added when the project needs automatic GitHub checks.