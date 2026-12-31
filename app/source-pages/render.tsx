import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { business } from "../business";
import { HomeInteractions } from "../home-interactions";
import { Footer, Header, QuoteForm } from "../home-sections";
import { ServiceGallery, ServiceHero } from "../service-sections";
import { electricianId, StructuredData, websiteId } from "../structured-data";
import serviceStyles from "../commercial-services/commercial.module.css";
import { projects, projectTerms } from "./project-data";
import { ProjectPhotos } from "./project-gallery";
import { ResidentialExteriorLightingCopy } from "./residential-exterior-lighting-copy";
import { ResidentialInteriorLightingCopy } from "./residential-interior-lighting-copy";
import { ResidentialNewBuildCopy } from "./residential-new-build-copy";
import { ResidentialOverviewCopy } from "./residential-overview-copy";
import { ResidentialOverviewFaq } from "./residential-overview-faq";
import { ResidentialServiceUpgradesCopy } from "./residential-service-upgrades-copy";
import { linkedPages, samplePost, type SourcePage } from "./routes";
import styles from "./source-pages.module.css";

const sampleDate = "2026-02-21";
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });

function pageUrl(path: string) {
  return new URL(path, business.url).href;
}

export function sourceMetadata(page: SourcePage): Metadata {
  const url = pageUrl(page.path);
  const title = "seoTitle" in page ? page.seoTitle : `${page.title} | Power Pros`;
  const images = "image" in page && page.image ? [pageUrl(page.image)] : undefined;
  const isSample = page.kind === "sample" || page.kind === "sample-archive";

  return {
    title,
    description: page.description,
    keywords: "keywords" in page ? [...page.keywords] : undefined,
    alternates: { canonical: url },
    openGraph: { title, description: page.description, url, images },
    robots: isSample ? { index: false, follow: true } : undefined,
  };
}

function PageSchema({ page }: { page: SourcePage }) {
  const url = pageUrl(page.path);
  const links = linkedPages(page);
  const collection = ["projects", "project-group", "project-archive", "sample-archive"].includes(page.kind);
  const organization = { "@id": electricianId, "@type": "Electrician", name: business.name, url: business.url };
  let subject: Record<string, unknown> | undefined;

  if (page.kind === "residential") {
    subject = {
      "@type": "Service", "@id": url + "#service", name: page.title, url,
      description: page.description, provider: organization,
      areaServed: { "@type": "State", name: "Connecticut" },
      ...("serviceCatalog" in page && {
        serviceType: page.serviceType,
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: page.serviceCatalog.title,
          itemListElement: page.serviceCatalog.items.map((name) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name },
          })),
        },
      }),
    };
  } else if (page.kind === "project") {
    subject = {
      "@type": "CreativeWork", "@id": url + "#project", name: page.title, url,
      image: pageUrl(page.image), datePublished: page.date, creator: organization,
    };
  } else if (page.kind === "sample") {
    subject = {
      "@type": "BlogPosting", "@id": url + "#post", headline: page.title, url,
      datePublished: sampleDate, description: samplePost.description,
      author: { "@type": "Person", name: "powerproselstg", url: pageUrl("/author/powerproselstg") },
    };
  } else if (links.length) {
    subject = {
      "@type": "ItemList", "@id": url + "#items",
      itemListElement: links.map((link, index) => ({
        "@type": "ListItem", position: index + 1, name: link.title, url: pageUrl(link.path),
      })),
    };
  }

  const webpage = {
    "@type": page.kind === "project-group" && page.photos.length ? "ImageGallery" : collection ? "CollectionPage" : "WebPage",
    "@id": url + "#webpage",
    name: page.title,
    url,
    description: page.description,
    inLanguage: "en-US",
    isPartOf: { "@id": websiteId },
    mainEntity: subject ? { "@id": subject["@id"] } : undefined,
    image: "image" in page && page.image ? pageUrl(page.image) : undefined,
  };

  return <StructuredData nodes={subject ? [webpage, subject] : [webpage]} />;
}

function ResidentialContent({ page }: { page: Extract<SourcePage, { kind: "residential" }> }) {
  return (
    <>
      <ServiceHero title={page.title} image={page.image} />
      {page.path === "/residential-services/new-build" ? (
        <ResidentialNewBuildCopy services={page.serviceCatalog.items} />
      ) : page.path === "/residential-services/service-upgrades" ? (
        <ResidentialServiceUpgradesCopy />
      ) : page.path === "/residential-services/exterior-lighting" ? (
        <ResidentialExteriorLightingCopy serviceCatalog={page.serviceCatalog} />
      ) : page.path === "/residential-services/interior-lighting" ? (
        <ResidentialInteriorLightingCopy serviceCatalog={page.serviceCatalog} />
      ) : (
        <ResidentialOverviewCopy />
      )}
      <ServiceGallery label="Residential electrical project photo carousel" />
      <div className="et-l et-l--post"><QuoteForm /></div>
      {page.path === "/residential-services" && <ResidentialOverviewFaq />}
    </>
  );
}

function ProjectContent({ page }: { page: Extract<SourcePage, { kind: "project" }> }) {
  const index = projects.findIndex((project) => project.slug === page.slug);
  const previous = projects[index - 1];
  const next = projects[index + 1];
  const tags = page.terms.flatMap((id) => projectTerms.filter((term) => term.id === id));

  return (
    <article className={styles.standard}>
      <h1>{page.title}</h1>
      {page.showDetails && (
        <p className={styles.meta}>{tags.map((term, i) => (
          <span key={term.id}>{i > 0 && ", "}<Link href={`/project_category/${term.slug}`}>{term.title}</Link></span>
        ))}</p>
      )}
      <Image className={styles.feature} src={page.image} alt={page.alt} width={page.width} height={page.height} sizes={`(max-width: 640px) 90vw, ${Math.min(page.width, 900)}px`} />
      {page.showDetails && (
        <>
          <p>Posted on <time dateTime={page.date}>{dateFormat.format(new Date(page.date))}</time></p>
          <nav className={styles.adjacent} aria-label="Adjacent projects">
            {previous && <Link href={`/project/${previous.slug}`}>← {previous.title}</Link>}
            {next && <Link href={`/project/${next.slug}`}>{next.title} →</Link>}
          </nav>
        </>
      )}
    </article>
  );
}

function SamplePost() {
  return (
    <article className={styles.standard}>
      <h1>{samplePost.title}</h1>
      <p className={styles.meta}>
        By <Link href="/author/powerproselstg">powerproselstg</Link> · <time dateTime={sampleDate}>Feb 21, 2026</time> ·{" "}
        <Link href="/category/uncategorized">Uncategorized</Link> · <a href="#comments">1 comment</a>
      </p>
      <p>{samplePost.description}</p>
      <section id="comments" className={styles.comment} aria-labelledby="sample-comments">
        <h2 id="sample-comments">1 Comment</h2>
        <p>
          <a href="https://wpengine.com/" target="_blank" rel="noopener noreferrer">A WordPress Commenter</a>{" "}
          on February 21, 2026 at 10:14 pm
        </p>
        <p>Hi, this is a comment.<br />
          To get started with moderating, editing, and deleting comments, please visit the Comments screen in the dashboard.<br />
          Commenter avatars come from <a href="https://gravatar.com/" target="_blank" rel="noopener noreferrer">Gravatar</a>.
        </p>
      </section>
    </article>
  );
}

function SourceContent({ page }: { page: SourcePage }) {
  if (page.kind === "residential") return <ResidentialContent page={page} />;
  if (page.kind === "project") return <ProjectContent page={page} />;
  if (page.kind === "sample") return <SamplePost />;

  const links = linkedPages(page);
  return (
    <div className={styles.standard}>
      <h1 className={styles.galleryTitle}>{page.title}</h1>
      {page.kind === "project-group" && page.photos.length > 0 && <ProjectPhotos title={page.title} photos={page.photos} />}
      {links.length > 0 && (
        <ul className={styles.links}>
          {links.map((link) => <li key={link.path}><Link href={link.path}>{link.title}</Link></li>)}
        </ul>
      )}
    </div>
  );
}

export function SourcePageView({ page }: { page: SourcePage }) {
  const isResidential = page.kind === "residential";
  return (
    <div id="page-container">
      <PageSchema page={page} />
      <div id="et-boc" className="et-boc">
        <Header contactHref={isResidential ? "#quote" : "/#quote"} />
        <div id="et-main-area">
          <main id="main-content" className={isResidential ? serviceStyles.page : undefined}>
            <SourceContent page={page} />
          </main>
          <Footer />
        </div>
      </div>
      <HomeInteractions key={page.path} />
    </div>
  );
}
