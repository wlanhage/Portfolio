# William Lanhage — Portfolio

Personal portfolio site for William Lanhage, a junior web developer based in Gothenburg, Sweden.

## Tech stack

- **React 18** + **TypeScript**
- **Vite** for build/dev tooling
- **Tailwind CSS** + **shadcn/ui** (Radix primitives)
- **Framer Motion** for page and element animations
- **TanStack Query** for data fetching
- **Sanity** as the headless CMS for projects (`client.ts`)
- **Supabase** client (used by the admin "Add Project" form)

## Getting started

```bash
npm install
npm run dev      # start the dev server on http://localhost:8080
```

## Scripts

| Command           | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Production build into `dist/`        |
| `npm run preview` | Preview the production build locally |
| `npm run lint`    | Run ESLint                           |

## Project structure

```
src/
  pages/         Route components (Index, Projects, ProjectDetail, About, Contact, NotFound)
  components/    Shared components incl. the custom cursor and shadcn/ui primitives
  wComponents/   App-specific components (navbar, loader)
  integrations/  Supabase client + generated types
client.ts        Sanity client + image URL helper
wlportfolio/     Sanity Studio (CMS schema + config)
```

## Content

Projects are managed in the Sanity Studio located in `wlportfolio/`. The site fetches them at
runtime via the Sanity client configured in `client.ts`.
