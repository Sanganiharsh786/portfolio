# Harsh Sangani — Portfolio

Portfolio for a Software Engineer specializing in **React, Next.js and TypeScript**.
Built with Next.js (App Router), React and Tailwind CSS. No animation libraries,
no 3D, no icon package — everything is CSS and inline SVG.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
```

```bash
npm run build   # production build
npm start
npm run lint
```

## Where the content lives

Everything the site says comes from two files. You should rarely need to touch
a component to change copy.

| What | File |
|------|------|
| Name, positioning, hero copy, services, why-work-with-me, process, skills, experience, craft, testimonials | [`src/data/config.js`](src/data/config.js) |
| Projects and their case studies | [`src/data/projects.js`](src/data/projects.js) |

### The one rule for these files

**Only put things there that are true.** No invented clients, user counts,
revenue, ratings or performance metrics. Sections that have no real content
(testimonials, draft projects) are built to render *nothing* rather than
render a placeholder.

## Projects

`src/data/projects.js` drives both the Selected Work section and the
`/projects/<id>` case-study pages.

- `featured: true` — renders as the large hero project with the full
  problem → solution → contribution story inline. Exactly one project should
  have it.
- `draft: true` — **not rendered anywhere.** Three drafts ship with the repo
  (government platform, cloud security scanner, trading/backtesting app) as
  scaffolding. Fill in every `TODO`, delete the `draft` flag, and the project
  appears in Selected Work with its own case-study page and sitemap entry.
- `images: []` — with no screenshot, a designed cover plate is rendered
  instead: the live domain as the hero element over a tinted gradient. It's
  deliberately *not* a mock interface — a fake wireframe reads as a broken
  loading state. **Real screenshots are still the biggest available upgrade to
  this section**: drop them in `public/screenshots/` and list the paths.
- `accent: "sky" | "violet"` — tints the cover plate so projects are
  distinguishable at a glance.

## Testimonials

`testimonials` in `src/data/config.js` is intentionally an empty array, so the
section doesn't render. Add a real entry and it appears automatically:

```js
export const testimonials = [
  { quote: "…", name: "…", role: "…", company: "…", link: "" },
];
```

## Contact form

`POST /api/contact` runs server-side only. Behaviour depends on configuration:

| State | What happens |
|-------|--------------|
| `RESEND_API_KEY` set | The message is delivered by email and the form shows success. |
| Key missing | The form says it isn't connected and offers a **prefilled mailto** so the message still reaches you. |
| Delivery fails | Same honest error + mailto fallback. |

It never reports a success that didn't happen. See [`.env.example`](.env.example)
for setup. The API key is read from the environment and never reaches the browser.

The form also validates server-side, escapes all input before templating it into
the email, and includes a honeypot field for bots.

## SEO

- Metadata, Open Graph, Twitter card and JSON-LD `Person` schema → `src/app/layout.js`
- Social share image is generated at build time → `src/app/opengraph-image.js`
- Sitemap → `src/app/sitemap.js` · robots → `src/app/robots.js`
- **The deployed URL lives in one place**: `siteUrl` in `src/data/config.js`.
  Change it there and metadata, canonicals, sitemap and robots all follow.

## The globe (Remote section)

`Globe3D` renders the auto-rotating dotted world globe with `globe.gl` +
`three`, recolouring itself when the theme is toggled. It requires
`public/data/countries.geojson` — without that file the globe renders empty.

## Accessibility & motion

- Skip link, semantic landmarks, one `<h1>` per page and ordered headings
- Keyboard-operable nav with a focus trap in the mobile menu and focus returned
  to the toggle on close
- Visible focus ring on every interactive element
- All decorative graphics are `aria-hidden`
- `prefers-reduced-motion` disables the reveal animations and the hero pipeline

## Structure

```
src/
  app/
    layout.js              # SEO, fonts, theme bootstrap, JSON-LD
    page.js                # home — assembles the sections in conversion order
    opengraph-image.js     # generated OG/Twitter image
    projects/[id]/page.js  # case study (statically generated per project)
    api/contact/route.js   # contact form delivery (server only)
    sitemap.js  robots.js
  components/              # one file per section, plus shared primitives
  data/
    config.js              # ← your info
    projects.js            # ← your projects
```

## Deploy

Push to GitHub and import on Vercel. Add `RESEND_API_KEY` (and optionally
`CONTACT_TO_EMAIL` / `CONTACT_FROM_EMAIL`) in the project's environment
variables if you want the contact form to deliver email.
