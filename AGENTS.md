# AGENTS.md — Claude Code Instructions

## Project

Personal portfolio website: kgalvan.dev
Stack: Next.js 15 (App Router) + TypeScript (strict) + Tailwind CSS v4 + Framer Motion

## Rules

### Code Style

- TypeScript strict mode. No `any`, no `@ts-ignore`.
- All React components use `"use client"` directive (Framer Motion requires it).
- Use `@/*` path alias for all imports.
- Tailwind utility classes for all styling. Use semantic color tokens (`text-accent`, `text-muted`, `bg-background`).
- Glass card styling: use the `.glass` CSS class from `globals.css`.
- One component per file in `components/`.
- Content data lives in `lib/data.ts` — never hardcode content strings in components.

### Commits

- Use conventional commits: `feat:`, `fix:`, `style:`, `refactor:`, `chore:`.
- Keep commits atomic — one logical change per commit.

### Testing

- Run `npm run build` after changes to verify zero errors.
- Run `npm run lint` to check for lint issues.

### Do Not

- Install packages without asking first.
- Create API routes — this is exported as a static site.
- Modify `tsconfig.json` or `next.config.ts` without asking.
- Add CSS modules, styled-components, or any non-Tailwind styling solution.
- Remove or modify the theme toggle system (class-based dark mode via `<html>`).

### File Map

- `app/page.tsx` — Single page composing all sections
- `app/layout.tsx` — Root layout with Geist fonts + metadata + theme script
- `app/globals.css` — Tailwind directives, theme tokens, glass utility
- `components/` — All UI components
- `lib/data.ts` — Portfolio content (bio, projects, links)
- `lib/utils.ts` — Utility functions (`cn()`)
- `public/projects/` — Project screenshot images
<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.

<!-- END:nextjs-agent-rules -->
