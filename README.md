# Sangani Harsh — Portfolio

A premium, modern portfolio for a Frontend Web Developer, built with **Next.js (App Router)**, **React**, **JavaScript**, and **Tailwind CSS**.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Build for production:

```bash
npm run build
npm start
```

## ✏️ Where to edit your content

Everything you'll want to change lives in two files — no need to touch components.

| What | File |
|------|------|
| Name, title, bio, email, **social links** (LinkedIn / Upwork), skills, services, experience, process | [`src/data/config.js`](src/data/config.js) |
| The 4 projects + full case studies | [`src/data/projects.js`](src/data/projects.js) |

### Add your real links
Open `src/data/config.js` → `socials` and replace the `"#"` placeholders:

```js
socials: {
  github: "https://github.com/sanganiharsh786",
  linkedin: "https://linkedin.com/in/your-handle", // ← ADD
  upwork:   "https://upwork.com/freelancers/your-id", // ← ADD
  email:    "mailto:sanganihrash786@gmail.com",
},
```

## 🗂️ Replacing the example projects

> The 4 projects shipped are clearly labeled **Example Project** and are **not** presented as real client work. Replace them anytime.

In `src/data/projects.js`, for each project:

1. Edit `title`, `category`, `description`, `role`, `technologies`.
2. Set `isExample: false` → the "Example Project" badge disappears automatically.
3. Add `github` and `liveDemo` URLs. **Leave them as `""` to hide that button** (no broken links).
4. Add screenshots: drop images in `public/` (e.g. `public/screenshots/shot1.png`) and reference them:
   ```js
   images: ["/screenshots/shot1.png", "/screenshots/shot2.png"],
   ```
   An empty `images: []` shows a labeled placeholder instead.
5. Fill in the `caseStudy` sections — these render on `/projects/<id>`.

## SEO

- Metadata, Open Graph, favicon → `src/app/layout.js`
- Sitemap → `src/app/sitemap.js` · Robots → `src/app/robots.js`
- **Set your real domain**: replace `https://your-domain.com` in `layout.js`, `sitemap.js`, `robots.js`, and `public/robots.txt`.

## Deploy

Works out of the box on **Vercel** (recommended for Next.js): push to GitHub, import the repo, deploy.

## Notes

- No fake statistics, testimonials, reviews, Upwork earnings, or Job Success Score are included — add real numbers only when you have them.
- Dark, developer-focused theme. Fully responsive (mobile → desktop). Respects `prefers-reduced-motion`.

## Structure

```
src/
  app/
    layout.js            # <head>, SEO, fonts
    page.js              # home (assembles all sections)
    projects/[id]/page.js# case study page
    sitemap.js  robots.js
  components/            # Navbar, Hero, About, Skills, Projects, ProjectCard,
                        # Services, Experience, Process, UpworkCTA, Contact, Footer …
  data/
    config.js            # ← your info
    projects.js          # ← your projects
```
