import type { Metadata } from "next";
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
  type CommercialService,
} from "./content";
import styles from "./commercial.module.css";
import { ServiceCopy, ServiceGallery, ServiceHero } from "../service-sections";

function pageDetails(service?: CommercialService) {
  return {
    ...(service ?? commercialOverview),
    url: new URL(service ? commercialServicePath(service.slug) : commercialPath, business.url).href,
    image: "/media/" + (service ? serviceHeroImage(service.slug) : commercialOverview.image),
  };
}

export function commercialMetadata(service?: CommercialService): Metadata {
  const { title, description, url, image } = pageDetails(service);
  return {
    title: `${title} | Power Pros`,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, images: [new URL(image, business.url).href] },
  };
}

function CommercialSchema({ service }: { service?: CommercialService }) {
  const { title, description, url, image } = pageDetails(service);
  const page = {
    "@type": service ? "WebPage" : "CollectionPage",
    "@id": url + "#webpage",
    url,
    name: title,
    description,
    inLanguage: "en-US",
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": url + (service ? "#service" : "#services") },
    primaryImageOfPage: { "@type": "ImageObject", url: new URL(image, business.url).href },
  };
  const subject = service ? {
    "@type": "Service",
    "@id": url + "#service",
    name: title,
    description,
    url,
    provider: { "@id": electricianId, "@type": "Electrician", name: business.name, url: business.url },
    areaServed: { "@type": "State", name: "Connecticut" },
  } : {
    "@type": "ItemList",
    "@id": url + "#services",
    itemListElement: commercialServices.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      url: new URL(commercialServicePath(item.slug), business.url).href,
    })),
  };
  return <StructuredData nodes={[page, subject]} />;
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

export function CommercialPage({ service }: { service?: CommercialService }) {
  const { title, image } = pageDetails(service);
  return (
    <div id="page-container">
      <CommercialSchema service={service} />
      <div id="et-boc" className="et-boc">
        <Header />
        <div id="et-main-area">
          <main id="main-content" className={styles.page}>
            <ServiceHero title={title} image={image} titleBand={!service} />
            {!service && <CommercialCards />}
            <ServiceCopy video={service && "video" in service ? service.video : undefined} />
            {service && <ServiceGallery label="Commercial electrical project photo carousel" />}
            <div className="et-l et-l--post"><QuoteForm /></div>
          </main>
          <Footer />
        </div>
      </div>
      <HomeInteractions key={service?.slug ?? commercialPath} />
    </div>
  );
}
