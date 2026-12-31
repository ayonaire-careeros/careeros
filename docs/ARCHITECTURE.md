# Architecture

## How a page is built

1. `app/(pages)/[slug]/page.tsx` asks `lib/api/endpoints/pages.ts` for the content of a slug.
2. That loads the matching file in `constants/pages`.
3. `components/blocks/page-renderer.tsx` renders its `blocks` in order. Each `type` maps to one
   component in `components/blocks`. It also sets the spacing between sections from their `tone`.

Block shapes are defined in `types/page.ts`. To add a block type, add its interface there, write
the component, and add a `case` to the renderer.

Two block types are different:

- `layout` holds a stored tree of elements for one-off designs. `layout-renderer.tsx` draws it,
  and `layout-behaviours.tsx` wires up its interactions.
- `freelanceBoard` renders a board from `components/boards`.

Pages with their own route (Home, jobs, companies, find talent, freelancers, projects, log in,
get started, dashboards) live in `app/` and use components from `components/`.

## Styles

- Tailwind classes in the components.
- `styles/globals.css` holds the colour and type tokens and imports the other stylesheets, which
  are split by area (`effects.css`, `boards.css`, `projects.css` and so on).

## Animations

- `components/animations` holds the effects; most are mounted once in `app/(pages)/layout.tsx`.
- GSAP is set up in `lib/gsap.ts`, smooth scrolling in `smooth-scroll.tsx`.
- Visitors who ask for reduced motion get no entrances, parallax or smooth scrolling.
- `docs/animations.md` lists every effect and its file.

## Forms

- Validation rules are Zod schemas in `schemas/`.
- The forms are in `components/sections/home/get-started-section.tsx`,
  `components/blocks/inquiry-form.tsx`, `components/auth` and `components/layout/newsletter-form.tsx`.
- They send through the functions in `lib/api/endpoints`.

## API client

- `lib/api/client.ts` is the one `fetch` wrapper. Its address comes from
  `NEXT_PUBLIC_API_BASE_URL`.
- `lib/api/endpoints` has one file per resource. They return sample data today.
- `docs/backend.md` explains how to switch them to a real backend.

## Security headers and redirects

`next.config.ts` sets the response headers and the redirects from the old `.html` addresses.
