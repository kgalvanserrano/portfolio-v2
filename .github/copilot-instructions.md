# Portfolio v2 — Copilot Instructions

## Project Overview
Personal portfolio for Kevin Galvan Serrano at kgalvan.dev. Single-page, scroll-driven, Apple-inspired design using Next.js 15 (App Router), TypeScript, Tailwind CSS v4, and Framer Motion.

## Architecture
- **Framework**: Next.js 15 with App Router, statically generated (SSG)
- **Styling**: Tailwind CSS v4 with `@theme inline` in `globals.css`. Custom tokens: `--color-accent`, `--color-muted`, `--color-glass-bg`, `--color-glass-border`
- **Animation**: Framer Motion — `useScroll`, `useTransform`, `whileInView`, `motion` components
- **Data**: All content lives in `lib/data.ts` as typed constants — no CMS, no markdown
- **Dark mode**: Class-based (`dark` class on `<html>`), toggled via `components/theme-toggle.tsx`, persisted to `localStorage`

## Coding Conventions
- All components in `components/` are client components (`"use client"`) since they use Framer Motion
- Use `@/*` path alias for imports
- Use Tailwind utility classes; avoid inline styles except for Framer Motion `style` prop
- Glass effect: use the `.glass` CSS class from `globals.css`
- Colors: use semantic tokens (`text-accent`, `text-muted`, `bg-background`, etc.) — never hardcode hex values in components
- Typography: Geist Sans (default) and Geist Mono (code) via CSS variables
- Icons: Lucide React only — import individual icons, not the whole library
- Keep components small and focused. One component per file.

## File Structure
```
app/           — Next.js App Router (layout, page, globals.css)
components/    — React components (one per file, "use client")
lib/           — Data constants and utility functions
public/        — Static assets (project screenshots in public/projects/)
```

## Do NOT
- Add dependencies without discussion
- Use `any` type
- Add comments that restate what the code does
- Create API routes — this is a static site
- Use CSS modules or styled-components
- Import from `next/font` in components — fonts are loaded in `layout.tsx` only
