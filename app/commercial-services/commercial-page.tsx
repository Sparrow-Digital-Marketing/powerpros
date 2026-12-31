import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { business } from "../business";
import { HomeInteractions } from "../home-interactions";
import { Footer, Header, QuoteForm } from "../home-sections";
import { electricianId, StructuredData, websiteId } from "../structured-data";
import {
  commercialOverview,
  commercialPath,
  commercialServicePath,
  commercialServices,
  serviceHeroImage,
  type CommercialNewBuild,
  type CommercialService,
} from "./content";
import styles from "./commercial.module.css";
import { ServiceCopy, ServiceGallery, ServiceHero } from "../service-sections";
import { BucketTruckCopy } from "./bucket-truck-copy";
import { ExteriorLightingCopy } from "./exterior-lighting-copy";
import { InteriorLightingCopy } from "./interior-lighting-copy";
import { ServiceUpgradesCopy } from "./service-upgrades-copy";
import { SurveillanceCameraCopy } from "./surveillance-camera-copy";

function pageDetails(service?: CommercialService) {
  return {
    ...(service ?? commercialOverview),
    url: new URL(service ? commercialServicePath(service.slug) : commercialPath, business.url).href,
    image: "/media/" + (service ? serviceHeroImage(service.slug) : commercialOverview.image),
  };
}

export function commercialMetadata(service?: CommercialService): Metadata {
  const page = pageDetails(service);
  const { title, description, url, image } = page;
  const seoTitle = "seoTitle" in page ? page.seoTitle : undefined;
  const keywords = "keywords" in page ? [...page.keywords] : undefined;
  return {
    title: seoTitle ?? `${title} | Power Pros`,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: { title: seoTitle ?? title, description, url, images: [new URL(image, business.url).href] },
  };
}

function CommercialSchema({ service }: { service?: CommercialService }) {
  const { title, description, url, image } = pageDetails(service);
  const serviceId = url + "#service";
  const listId = url + "#services";
  const page = {
    "@type": service ? "WebPage" : "CollectionPage",
    "@id": url + "#webpage",
    url,
    name: title,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": websiteId },
    mainEntity: service ? { "@id": serviceId } : [{ "@id": serviceId }, { "@id": listId }],
    primaryImageOfPage: { "@type": "ImageObject", url: new URL(image, business.url).href },
  };
  const subject = {
    "@type": "Service",
    "@id": serviceId,
    name: title,
    description,
    url,
    provider: { "@id": electricianId, "@type": "Electrician", name: business.name, url: business.url },
    areaServed: { "@type": "State", name: "Connecticut" },
  };

  if (service) {
    return <StructuredData nodes={[page, {
      ...subject,
      ...("serviceType" in service && { serviceType: service.serviceType }),
      ...("audienceType" in service && {
        audience: { "@type": "BusinessAudience", audienceType: service.audienceType },
      }),
      ...("serviceCatalog" in service && {
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: service.serviceCatalog.title,
          itemListElement: service.serviceCatalog.items.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      }),
    }]} />;
  }

  const services = commercialServices.map(({ slug, title: name }) => ({
    name,
    url: new URL(commercialServicePath(slug), business.url).href,
  }));
  const overviewService = {
    ...subject,
    serviceType: "Commercial electrical services",
    audience: {
      "@type": "BusinessAudience",
      audienceType: "Businesses, property owners, general contractors, and real estate developers",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Commercial Electrical Services",
      itemListElement: services.map((item) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", "@id": item.url + "#service", ...item },
      })),
    },
  };
  const serviceList = {
    "@type": "ItemList",
    "@id": listId,
    itemListElement: services.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      ...item,
    })),
  };
  return <StructuredData nodes={[page, overviewService, serviceList]} />;
}

function CommercialCards() {
  return (
    <nav className={styles.cardSection} aria-label="Commercial electrical services">
      <ul className={styles.cards}>
        {commercialServices.map((service) => (
          <li key={service.slug}>
            <Link className={styles.card} href={commercialServicePath(service.slug)}>
              <Image src={`/media/${service.icon}`} alt="" width={138} height={138} />
              <span>
                {service.cardLines.map((line) => <span key={line}>{line}</span>)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function CommercialPage({
  service,
  heading,
  body,
  afterGallery,
  afterQuote,
  schema = <CommercialSchema service={service} />,
}: {
  service?: CommercialService;
  heading?: string;
  body?: ReactNode;
  afterGallery?: ReactNode;
  afterQuote?: ReactNode;
  schema?: ReactNode;
}) {
  const { title, image } = pageDetails(service);
  const newBuild = service?.slug === "new-build" ? service : undefined;
  return (
    <div id="page-container">
      {schema}
      <div id="et-boc" className="et-boc">
        <Header />
        <div id="et-main-area">
          <main id="main-content" className={styles.page}>
            <ServiceHero title={heading ?? title} image={image} titleBand={!service} />
            {!service && <CommercialCards />}
            {body ?? (service?.slug === "service-upgrades" ? (
              <ServiceUpgradesCopy serviceCatalog={service.serviceCatalog} />
            ) : service?.slug === "bucket-truck" ? (
              <BucketTruckCopy serviceCatalog={service.serviceCatalog} />
            ) : service?.slug === "surveillance-camera-installation" ? (
              <SurveillanceCameraCopy />
            ) : service?.slug === "exterior-lighting" ? (
              <ExteriorLightingCopy serviceCatalog={service.serviceCatalog} />
            ) : service?.slug === "interior-lighting" ? (
              <InteriorLightingCopy serviceCatalog={service.serviceCatalog} />
            ) : (
              <ServiceCopy
                video={newBuild?.video}
                afterVideo={newBuild && <NewBuildVideoCopy />}
              >
                {newBuild && <NewBuildCopy installationServices={newBuild.serviceCatalog} />}
              </ServiceCopy>
            ))}
            {service && <ServiceGallery label="Commercial electrical project photo carousel" />}
            {afterGallery}
            <div className="et-l et-l--post"><QuoteForm /></div>
            {afterQuote}
          </main>
          <Footer />
        </div>
      </div>
      <HomeInteractions key={service?.slug ?? commercialPath} />
    </div>
  );
}

function NewBuildCopy({
  installationServices,
}: {
  installationServices: CommercialNewBuild["serviceCatalog"];
}) {
  return (
    <div className={styles.serviceBodyCopy}>
      <h2>Commercial Electrical Services for New Construction in Connecticut</h2>
      <p>
        Building a new commercial facility requires a dependable electrical infrastructure designed to support operational efficiency, safety, productivity, and future growth. Our professional commercial electricians provide comprehensive electrical services for new construction projects throughout Connecticut. From initial planning and electrical system design to final installation and testing, we work closely with general contractors, architects, engineers, developers, and property owners to help keep projects on schedule and within budget.
      </p>
      <h3>{installationServices.title}</h3>
      <p>
        Every commercial new build presents unique electrical requirements. Whether constructing an office building, manufacturing facility, retail center, warehouse, healthcare facility, or educational institution, we provide electrical solutions tailored to your building&apos;s specific operational demands.
      </p>
      <p>Our commercial new construction electrical services include:</p>
      <ul>
        {installationServices.items.map((item) => <li key={item}>{item}</li>)}
      </ul>
      <h2>Building for Safety, Efficiency, and Future Growth</h2>
      <p>
        A professionally installed electrical system is essential to the long-term performance of any commercial property. We prioritize workmanship, energy efficiency, accessibility, and compliance with applicable Connecticut building codes and National Electrical Code (NEC) requirements.
      </p>
      <p>
        By coordinating with other construction trades, we help minimize scheduling conflicts, reduce unnecessary delays, and support a smoother construction process. We also consider future electrical demands, allowing businesses to accommodate expanding operations, emerging technologies, and additional equipment.
      </p>
    </div>
  );
}

function NewBuildVideoCopy() {
  return (
    <div className={styles.serviceBodyCopy}>
      <h2>Your Connecticut Commercial Electrical Contractor</h2>
      <p>
        Serving commercial construction projects throughout Connecticut, including Hartford, New Haven, Bridgeport, Stamford, Waterbury, Danbury, Norwalk, and surrounding communities, we understand the importance of reliable communication, professional project management, and dependable electrical installations.
      </p>
      <p>
        From small commercial developments to large-scale industrial construction, our goal is to deliver safe, efficient, and reliable electrical systems built to support your business for years to come.
      </p>
      <p>
        Contact us today to discuss your upcoming commercial construction project, electrical requirements, project specifications, and scheduling needs.
      </p>
    </div>
  );
}
