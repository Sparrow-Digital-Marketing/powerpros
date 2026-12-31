import type { Metadata } from "next";
import Link from "next/link";
import { business } from "../business";
import { HomeInteractions } from "../home-interactions";
import { Footer, Header } from "../home-sections";
import { StructuredData, websiteId } from "../structured-data";
import type { privacyPolicy } from "./content";
import styles from "./policy.module.css";

export function policyMetadata(title: string, path: string): Metadata {
  return {
    title: `${title} | Power Pros Electrical Services`,
    alternates: { canonical: new URL(path, business.url).href },
    robots: { index: false, follow: false },
  };
}

export function PolicyPage({ title, path, blocks }: {
  title: string;
  path: string;
  blocks: typeof privacyPolicy;
}) {
  const url = new URL(path, business.url).href;

  return (
    <div id="page-container">
      <StructuredData nodes={[{
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: title,
        inLanguage: "en-US",
        isPartOf: { "@id": websiteId },
      }]} />
      <div id="et-boc" className="et-boc">
        <Header contactHref="/#quote" />
        <div id="et-main-area">
          <main id="main-content" className={styles.policy}>
            <h1>{title}</h1>
            <p className={styles.notice}>Draft for review</p>
            {blocks.map((block) => {
              if (block.kind === "list") {
                return <ul key={block.items[0]}>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>;
              }
              if (block.kind === "heading") return <h2 key={block.text}>{block.text}</h2>;
              if (block.kind === "privacy-link") {
                return <p key={block.text}>{block.text}<Link href="/privacy-policy">here</Link>.</p>;
              }
              return <p key={block.text}>{block.text}</p>;
            })}
          </main>
          <Footer />
        </div>
      </div>
      <HomeInteractions />
    </div>
  );
}
