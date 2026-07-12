# Kaushik Das — Portfolio

A cream-toned editorial developer portfolio built from my resume with Next.js, Tailwind CSS, and Motion.

## Stack

- **Next.js 16** (App Router, Turbopack)
- **Tailwind CSS v4** — design tokens via `@theme`
- **Motion** — section reveals and preloader
- **Lenis** — smooth scrolling
- **Playfair Display + Inter** — editorial typography

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Structure

- `src/lib/data.ts` — resume content (profile, experience, skills, education, projects)
- `src/components/sections/` — page sections (Hero, About, Work, Skills, Experience, Education, Contact)

## Customizing

- **Links**: update LinkedIn / GitHub URLs in `src/lib/data.ts`
- **Colors**: tweak tokens in `src/app/globals.css` under `@theme`
- **Fonts**: swap Playfair / Inter in `src/app/layout.tsx`

## Graphify

This project includes a Graphify knowledge graph rule (`.cursor/rules/graphify.mdc`). Regenerate after code changes:

```bash
python -m graphify update .
```

View the interactive graph at `graphify-out/graph.html`.
