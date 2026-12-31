import type { Metadata } from "next";
import { AboutCopy } from "./about-copy";
import { AboutLowerCopy } from "./about-lower-copy";
import { business } from "../business";
import { commercialMetadata, CommercialPage } from "../commercial-services/commercial-page";
import { commercialServices } from "../commercial-services/content";
import { electricianId, StructuredData, websiteId } from "../structured-data";

const newBuild = commercialServices.find((service) => service.slug === "new-build")!;
const title = "About Power Pros Electrical Services";
const description = "Power Pros Electrical Services is a locally owned, licensed and insured electrical contractor providing commercial and residential services throughout Connecticut.";
const url = new URL("/about", business.url).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    ...commercialMetadata(newBuild).openGraph,
    title,
    description,
    url,
  },
};

export default function AboutPage() {
  return (
    <CommercialPage
      service={newBuild}
      heading={title}
      body={<AboutCopy />}
      afterGallery={<AboutLowerCopy />}
      schema={
        <StructuredData
          nodes={[
            {
              "@type": "AboutPage",
              "@id": url + "#webpage",
              url,
              name: title,
              description,
              inLanguage: "en-US",
              isPartOf: { "@id": websiteId },
              mainEntity: {
                "@id": electricianId,
                "@type": "Electrician",
                name: business.name,
                url: business.url,
              },
            },
          ]}
        />
      }
    />
  );
}
