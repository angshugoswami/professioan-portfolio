# Sugato Goswami — Portfolio

Personal portfolio of **Sugato Goswami**, Full Stack Developer | Front End Specialist.
Built with Next.js 16 (App Router, Cache Components), TypeScript (strict), Tailwind CSS v4,
Framer Motion and next-themes, styled with the tese design system.

## Quick start

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script              | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Start the dev server                 |
| `npm run build`     | Production build                     |
| `npm run start`     | Serve the production build           |
| `npm run lint`      | ESLint (Next.js + TypeScript rules)  |
| `npm run typecheck` | `tsc --noEmit`                       |
| `npm run format`    | Prettier (with Tailwind class order) |

## Environment variables

| Name                   | Required         | Purpose                                                             |
| ---------------------- | ---------------- | ------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Yes (production) | Canonical URL for metadata, sitemap, robots, Open Graph and JSON-LD |

## Customising content

**All content lives in [`src/data/portfolio.ts`](src/data/portfolio.ts).** Edit that one file to
update the profile, stats, skills, experience, projects, education, certifications, services and
work modes. Look for `TODO` comments for missing information (GitHub, project links,
certifications).

- **Photo:** `public/images/sugato-goswami.jpg` (used unmodified; cropped only via CSS).
- **CV:** `public/cv/Sugato-Goswami-CV.pdf`. Replace the file and keep the name, or update `profile.cv`.
- **Design tokens:** colours (tese tokens), radii, fluid type and motion easing are CSS variables at the
  top of [`src/app/globals.css`](src/app/globals.css) (light in `:root`, dark in `.dark`).

## Project structure

```
src/
├── app/                  # Routes, metadata, OG image, sitemap, robots, 404, error, loading
├── components/
│   ├── layout/           # Navbar, footer, scroll progress
│   ├── motion/           # Reveal animation primitive
│   ├── sections/         # One component per page section
│   ├── seo/              # JSON-LD (Person + WebSite)
│   └── ui/               # Small reusable UI pieces
├── data/                 # ← Typed portfolio content (edit me)
└── lib/                  # Utilities and site config
```

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. On [vercel.com/new](https://vercel.com/new), import the repo (framework auto-detected).
3. Add `NEXT_PUBLIC_SITE_URL` (Project → Settings → Environment Variables).
4. Deploy. Add a custom domain and set `NEXT_PUBLIC_SITE_URL` to it, then redeploy.

## Quality notes

- Server Components by default; client JS only for interactivity (nav, theme, motion, modal).
- `LazyMotion` + `m` components keep Framer Motion small; `MotionConfig reducedMotion="user"`
  and CSS honour `prefers-reduced-motion`.
- Styled with the [tese design system](https://tese.io/design): `--tese-*` tokens, Poppins, flat
  surfaces + hairlines (no shadows/gradients/glass), one lime action per view, tese motion curves.
- Accessible: skip link, landmark structure, single `h1`, keyboard-operable tabs and dialog,
  focus trapping in the mobile menu, visible focus rings, WCAG AA colour pairs in both themes.
