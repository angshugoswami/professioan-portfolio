import { education, experience, profile, projects, skillGroups } from "@/data/profile";
import { siteUrl } from "./site";

/**
 * Tells search engines who this page is about, in schema.org terms. Built from
 * the same data as the page, so the two always agree.
 */
export function structuredData() {
  const personId = `${siteUrl}/#person`;
  const [current] = experience;
  const [locality, region] = profile.location.split(", ");

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: profile.name,
        description: profile.seo.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#page`,
        url: siteUrl,
        name: profile.seo.title,
        dateModified: profile.updated,
        isPartOf: { "@id": `${siteUrl}/#website` },
        mainEntity: { "@id": personId },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: profile.name,
        url: siteUrl,
        image: `${siteUrl}/opengraph-image`,
        description: profile.summary[0],
        jobTitle: current.title,
        worksFor: { "@type": "Organization", name: current.company, url: current.url },
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: locality,
          addressRegion: region,
          addressCountry: "IN",
        },
        alumniOf: [...new Set(education.map((item) => item.place))].map((name) => ({
          "@type": "EducationalOrganization",
          name,
        })),
        knowsAbout: skillGroups.flatMap((group) => group.skills),
        sameAs: Object.values(profile.links).filter(Boolean),
      },
      ...projects.map((project) => ({
        "@type": "CreativeWork",
        name: project.name,
        headline: `${project.name}: ${project.subtitle}`,
        description: project.points[0],
        keywords: project.stack.join(", "),
        creator: { "@id": personId },
      })),
    ],
  };
}
