import { business } from "./business";

export const websiteId = business.url + "#website";
export const electricianId = business.url + "#electrician";

export function StructuredData({ nodes }: { nodes: readonly object[] }) {
  const json = JSON.stringify({
    "@context": "https://schema.org",
    "@graph": nodes,
  }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}

export function WebsiteSchema() {
  return (
    <StructuredData
      nodes={[
        {
          "@type": "WebSite",
          "@id": websiteId,
          name: "Power Pros Electrical Services",
          url: business.url,
          inLanguage: "en-US",
        },
      ]}
    />
  );
}
