# Sugato Goswami: portfolio

A portfolio built with Next.js (App Router), TypeScript, Tailwind CSS, React Three Fiber, drei, Framer Motion and Lenis. It contains no image files: every visual is drawn with shaders, geometry, CSS, SVG or type. The design system follows https://tese.io/design: Poppins, black on white and stone, lime for primary actions only, 8px and 12px corners, hairlines instead of shadows, and short, calm motion.

## Run locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:3000. To test the production version, run `npm run build`, then `npm start`.

## Update the content

All text and links are in `src/data/profile.ts`. Links are optional: one that is `null` is left off the page. `profile.links.github` is `null` for now; add your URL to show a GitHub button in the contact section.

To replace the CV, overwrite `public/Sugato-Goswami-CV.pdf`. Colours, type sizes, corners and motion timings are design tokens at the top of `src/app/globals.css`.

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

## How the 3D works

The hero shows a dotted globe whose arcs link one hub to six systems, with lime pulses travelling along them (`src/components/globe`, geometry in `src/lib/globe.ts`). The places are abstract, not real locations. The same geometry draws the still SVG fallback and the social preview image.

Each role and the Helixa project has one tilted presentation scene, drawn in HTML and CSS 3D (`src/components/scenes`): a client onboarding console for tese.io, a fan of three product screens for TGB Infotech, and an exploded stack of Helixa's layers. Each eases to its resting angle as it scrolls into view. If you add a role, add its scene to the `scenes` list in `src/components/sections/experience.tsx`.

`src/lib/hooks.ts` picks a detail level for the globe after the page has loaded:

| Level | When                                                       | What is shown                                |
| ----- | ---------------------------------------------------------- | -------------------------------------------- |
| high  | Capable computers                                          | The globe turns with time, scroll and cursor |
| low   | Phones, touch devices, low memory or few cores, data saver | Fewer dots; turns with time and scroll       |
| still | Reduced motion is on                                       | A still globe; presentation scenes lie flat  |
| none  | No WebGL, or software rendering only                       | The SVG globe                                |
