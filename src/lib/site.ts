import { profile } from "@/data/portfolio";

/** Canonical site URL. Set NEXT_PUBLIC_SITE_URL in production (see .env.example). */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");

export const siteTitle = `${profile.name} — ${profile.headline}`;

export const siteDescription =
  "Sugato Goswami is a Full Stack Developer and Front End Specialist with 2.5+ years of experience building scalable, responsive React.js and Next.js applications for education, AI, OTT, ESG and analytics platforms. Open to work worldwide — remote, hybrid, on-site and relocation.";

/** Fixed date of the last content update, used by the sitemap. Update when you edit /data. */
export const contentUpdatedAt = "2026-12-01";
