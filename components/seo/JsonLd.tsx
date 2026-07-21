import { CONTACT } from "@/lib/content/contact";
import { IDENTITY } from "@/lib/content/identity";
import { getSiteUrl, siteConfig } from "@/lib/site";

function JsonLdScript({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function JsonLd() {
  const siteUrl = getSiteUrl();

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: IDENTITY.name,
    jobTitle: IDENTITY.title,
    url: siteUrl,
    sameAs: [CONTACT.github, CONTACT.linkedin],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteUrl,
    description: siteConfig.description,
    inLanguage: "en",
  };

  return (
    <>
      <JsonLdScript data={person} />
      <JsonLdScript data={website} />
    </>
  );
}
