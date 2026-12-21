# Sugato Goswami: portfolio

A 3D storytelling portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, React Three Fiber, drei, Framer Motion and Lenis. It contains no image files: every visual is drawn with shaders, geometry, CSS, SVG or type.

## Run locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test the production version, run `npm run build`, then `npm start`.

## Update the content

All text and links are in `src/data/profile.ts`. Links are optional: one that is `null` is left off the page. `profile.links.github` is `null` for now; add your URL to show a GitHub button in the contact section.

To replace the CV, overwrite `public/Sugato-Goswami-CV.pdf`. Page colours are at the top of `src/app/globals.css`; bead colours are in `src/lib/formations.ts`.

## Deploy on Vercel

1. Commit the project and push it to a GitHub repository.
2. On https://vercel.com/new, import the repository. Vercel detects Next.js, so keep the default settings.
3. Select Deploy.
4. If you add a custom domain, set `NEXT_PUBLIC_SITE_URL` to it (for example `https://example.com`) and redeploy, so search and social previews use the right address.

## Get found on Google

The page already has a title, description, structured data, sitemap, robots file and social preview, all built from `src/data/profile.ts`. After the site is live:

1. Set `NEXT_PUBLIC_SITE_URL` to your final address and redeploy.
2. In [Google Search Console](https://search.google.com/search-console), add the site as a URL prefix property and choose the HTML tag method. Put the value from `content="..."` in `GOOGLE_SITE_VERIFICATION`, redeploy, then select Verify.
3. Submit `sitemap.xml` under Sitemaps, then use URL Inspection on the home page and select Request indexing.
4. Link to the site from LinkedIn, GitHub and anywhere else you have a profile.
5. When you change the content, update `profile.updated`.

## How the 3D story works

One set of beads takes a new shape for each chapter: sea, sphere, network, chart, double helix, five skill objects (browser, database, neural network, conversation, gear), graduation cap and paper plane. Clicking the page sends a ripple through them. The shapes are in `src/lib/formations.ts`, in the same order as the chapters in `src/app/page.tsx`. If you add a role or project, add a shape for it, update `STAGES` and `SKILLS_STAGE`, and add its side to `SIDES` in `src/components/story/scene.tsx`.

`src/lib/hooks.ts` picks a detail level after the page has loaded:

| Level | When                                                       | What is shown                               |
| ----- | ---------------------------------------------------------- | ------------------------------------------- |
| high  | Capable computers                                          | 1,900 beads that react to cursor and scroll |
| low   | Phones, touch devices, low memory or few cores, data saver | 800 simpler beads that react to scroll      |
| still | Reduced motion is on                                       | Shapes change per chapter without animating |
| none  | No WebGL, or software rendering only                       | A still SVG version of the sea              |
