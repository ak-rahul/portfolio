# Portfolio

Personal portfolio site for AK Rahul — AI Developer & Agentic Systems Engineer. A single-page Next.js site showcasing projects, skills, and background in multi-agent systems, LangChain, and RAG.

## Tech stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/), [shadcn/ui](https://ui.shadcn.com/) components
- **Motion**: [Lenis](https://github.com/darkroomengineering/lenis) for inertial smooth scroll, scroll-triggered reveals via `IntersectionObserver`
- **Fonts**: Newsreader (display), IBM Plex Sans (body), IBM Plex Mono (labels), via `next/font/google`
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: TypeScript

## Design

Warm ivory paper with one deep bottle-green accent and a rare cognac detail color. Newsreader serif display type, IBM Plex Sans body, IBM Plex Mono labels. Hairline 1px rules instead of shadows or pill badges, no decorative canvas backgrounds. Light mode only. Color tokens live in `app/globals.css`; the generated icon and Open Graph images (`app/icon.tsx`, `app/apple-icon.tsx`, `app/opengraph-image.tsx`) carry the same hex values and need updating by hand if the palette changes.

## Getting started

```bash
git clone https://github.com/ak-rahul/portfolio.git
cd portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

```bash
npm run dev      # Start dev server
npm run build    # Production build
npm run start    # Serve production build
npm run lint     # ESLint
npx tsc --noEmit # Type check
```

## Deployment

Deploys to [Vercel](https://vercel.com/) with zero extra configuration — push to `main` and Vercel builds and deploys automatically. `.github/workflows/ci.yml` runs lint, typecheck, and build on pushes to `main` and on pull requests targeting `main`, as a separate check; it doesn't deploy anything.

## Content

All displayed content lives in `data/`. Update these files, not the section components:

- `data/site.ts`: site URL, name, role, description and social links (also feeds metadata, sitemap, robots, manifest and JSON-LD)
- `data/projects.ts`: projects in display order. `featured: true` puts a project in the two large spotlight cards; add `demo` or `pypi` URLs to show those links
- `data/skills.ts`: skill categories and the "Also proficient in" list
- `data/about.ts`: About highlights, headline stats and the Hero credentials line
