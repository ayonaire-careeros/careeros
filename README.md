# Cavaliers OS

The Cavaliers OS website: marketing pages, job and talent boards, and the employer and
freelancer dashboards. It is a frontend only, running on sample data until a backend is connected.

## Tech stack

- Next.js 16 (App Router) and React 19
- TypeScript (strict)
- Tailwind CSS 4
- GSAP for animations and Lenis for smooth scrolling
- React Hook Form and Zod for forms
- Vitest and Playwright for tests

## Requirements

Node.js 22.22.2 or newer and npm.

## Install and run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm run start
```

## Checks

| Command             | What it does  |
| ------------------- | ------------- |
| `npm run typecheck` | TypeScript    |
| `npm run lint`      | ESLint        |
| `npm test`          | Unit tests    |
| `npm run test:e2e`  | Browser tests |

The browser tests build the site first. Run `npx playwright install chromium` once, or set
`PW_CHANNEL=chrome` to use your installed Chrome.

## Deploy to Vercel

1. Push the code to your Git host.
2. In Vercel, choose **Add New > Project** and import the repository. Vercel detects Next.js, so
   keep the default build settings.
3. Add the environment variables below under **Settings > Environment Variables**.
4. Press **Deploy**. Add your domain under **Settings > Domains**.

## Environment variables

For local work, create a file named `.env.local` with the variables below. The site also runs
without one.

| Name                       | Needed            | Value                                              |
| -------------------------- | ----------------- | -------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL`     | Yes, on live site | Public address of the site, with no trailing slash |
| `NEXT_PUBLIC_API_BASE_URL` | No                | Backend address. Leave empty to run on sample data |

Both are read at build time, so redeploy after changing them. They are visible in the browser:
never put a key or a secret in them. See `docs/backend.md` for connecting the backend and `docs/ARCHITECTURE.md` for how the code
fits together.

## Folder structure

```
app/            routes only: pages, layouts, error and not-found
components/
  ui/           buttons, inputs, headings and other small pieces
  layout/       header, menus, footer
  blocks/       the page sections that content files are made of
  sections/     Home page sections
  boards/       job and talent boards
  dashboard/    employer and freelancer workspaces
  auth/         log in and sign up
  animations/   scroll, hover and page effects
  product/ profile/ projects/ seo/
constants/      page content and sample data (constants/pages has one file per page)
lib/            helpers; lib/api is the API client
hooks/          shared React hooks
schemas/        form validation rules
styles/         global and area stylesheets
types/          shared TypeScript types
public/         images, icons
tests/          browser tests (unit tests sit next to the code)
docs/           architecture, backend and animation notes
```

## Add or edit a page

Most pages are one content file in `constants/pages`, named after the address:
`constants/pages/about.ts` is `/about`.

**Edit:** change the text or data in that file.

**Add:**

1. Create `constants/pages/my-page.ts` that exports `page`, typed as `PageContent`
   (see `types/page.ts`):

   ```ts
   import type { PageContent } from "@/types/page";

   export const page: PageContent = {
     slug: "my-page",
     template: "company",
     title: "My page",
     description: "One sentence for search results.",
     blocks: [
       {
         type: "hero",
         variant: "center",
         title: "My page",
         lead: "A short introduction.",
         actions: [],
       },
     ],
   };
   ```

2. Add one line to `constants/pages/index.ts`:
   `"my-page": () => import("./my-page"),`

The page is then built at `/my-page` and listed in the sitemap. Each entry in `blocks` has a
`type`; `components/blocks/page-renderer.tsx` picks the component for it. Copy a block from a
page that looks like what you want.

## SEO

Every page has its own title, description, canonical link and share image (`lib/seo.ts`).
Set `NEXT_PUBLIC_SITE_URL` to the real domain before going live, then submit
`/sitemap.xml` in Google Search Console.
