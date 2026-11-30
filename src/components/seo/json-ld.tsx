import { education, experience, profile, seoKeywords, skillGroups } from "@/data/portfolio";
import { siteDescription, siteTitle, siteUrl } from "@/lib/site";

export function JsonLd() {
  const current = experience[0];
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteTitle,
        description: siteDescription,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: profile.name,
        url: siteUrl,
        image: `${siteUrl}${profile.photo.src}`,
        jobTitle: "Full Stack Developer | Front End Specialist",
        description: siteDescription,
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Burnpur",
          addressRegion: "West Bengal",
          addressCountry: "IN",
        },
        worksFor: { "@type": "Organization", name: current.company },
        hasOccupation: {
          "@type": "Occupation",
          name: "Full Stack Developer",
          occupationLocation: { "@type": "Country", name: "Worldwide" },
          skills: skillGroups.flatMap((g) => g.skills).join(", "),
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: education[0].institution,
        },
        knowsAbout: [...new Set([...skillGroups.flatMap((g) => g.skills), ...seoKeywords.slice(1)])],
        sameAs: profile.socials.filter((s) => s.href.startsWith("http")).map((s) => s.href),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // Escape "<" to prevent any chance of breaking out of the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
