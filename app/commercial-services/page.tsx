import Image from "next/image";
import Link from "next/link";
import { business } from "../business";
import { commercialMetadata, CommercialPage } from "./commercial-page";
import { commercialServicePath } from "./content";
import styles from "./commercial.module.css";

export const metadata = commercialMetadata();

const faqQuestions = [
  "What commercial electrical services does Power Pros provide in Connecticut?",
  "What areas of Connecticut does Power Pros Electrical Services serve?",
  "What types of businesses does Power Pros work with?",
  "When should a business upgrade its commercial electrical panel?",
  "Does Power Pros provide electrical installations for new commercial construction?",
];

export default function CommercialServicesPage() {
  return (
    <CommercialPage
      body={
        <div className={styles.copy}>
          <div className={styles.serviceBodyCopy}>
            <h2>Professional Commercial Electrical Services in Connecticut</h2>
            <p>
              Power Pros Electrical Services provides commercial electrical services in Connecticut for businesses, property owners, general contractors, and real estate developers. Based in Meriden, our team serves Hartford, New Haven, Waterbury, Middletown, Bridgeport, Stamford, Danbury, Norwalk, and surrounding communities.
            </p>
            <h2>Comprehensive Commercial Electrical Solutions</h2>
            <p>
              Power Pros Electrical Services is a Connecticut commercial electrical contractor providing new construction electrical installations, electrical panel upgrades, bucket truck services, surveillance camera installations, and commercial interior and exterior lighting for businesses throughout Connecticut.
            </p>
            <p>
              From initial construction to electrical system modernization, our commercial electricians deliver dependable solutions designed to support safety, energy efficiency, and business growth.
            </p>
            <ul>
              <li>
                <strong><Link href={commercialServicePath("new-build")}>Commercial New Construction:</Link></strong>{" "}
                Complete electrical infrastructure, commercial electrical wiring, power distribution, and installations for new commercial buildings.
              </li>
              <li>
                <strong><Link href={commercialServicePath("service-upgrades")}>Commercial Service Upgrades:</Link></strong>{" "}
                Commercial electrical panel upgrades, increased electrical capacity, and modernization of commercial power distribution systems.
              </li>
              <li>
                <strong><Link href={commercialServicePath("bucket-truck")}>Commercial Bucket Truck Services:</Link></strong>{" "}
                Elevated electrical installations, parking lot lighting, illuminated signage, and maintenance.
              </li>
              <li>
                <strong><Link href={commercialServicePath("surveillance-camera-installation")}>Surveillance Camera Installation:</Link></strong>{" "}
                Business security camera systems that help protect employees, customers, equipment, and commercial properties.
              </li>
              <li>
                <strong><Link href={commercialServicePath("exterior-lighting")}>Commercial Exterior Lighting:</Link></strong>{" "}
                Energy-efficient outdoor lighting solutions that enhance property appearance, visibility, accessibility, and security.
              </li>
              <li>
                <strong><Link href={commercialServicePath("interior-lighting")}>Commercial Interior Lighting:</Link></strong>{" "}
                Customized interior lighting installations and commercial LED lighting upgrades that improve workplace productivity, customer experiences, and energy efficiency.
              </li>
            </ul>
          </div>
          <div className={styles.serviceBodyCopy}>
            <h2>Electrical Expertise Across Multiple Industries</h2>
            <p>
              We provide commercial electrical services for healthcare facilities, gyms and fitness centers, restaurants, retail stores, business offices, transportation facilities, industrial facilities, government buildings, and commercial developments.
            </p>
            <p>
              Our commitment to quality workmanship, electrical safety, electrical code compliance, and professional project coordination helps Connecticut businesses maintain reliable electrical infrastructure while minimizing operational disruptions.
            </p>
            <h2>Commercial Electrical Service Area</h2>
            <p>
              Our commercial electricians serve Cheshire, Hamden, Bristol, and New Britain in Central Connecticut, as well as Milford, Fairfield, and other communities across the state.
            </p>
            <p>
              Choose Power Pros Electrical Services for your next commercial electrical installation, renovation, or infrastructure upgrade. Call{" "}
              <a href={`tel:${business.phone.international}`}>{business.phone.display}</a> today to discuss your project requirements and request a quote.
            </p>
            <div className={styles.wiringPhotos}>
              <Image
                src="/media/commercial-electrical-wiring-001.jpg"
                alt="Electrician working on wiring inside an exposed stud wall"
                width={1000}
                height={650}
                sizes="(max-width: 479px) 90vw, (max-width: 767px) 45vw, 21vw"
              />
              <Image
                src="/media/commercial-electrical-wiring-002.jpg"
                alt="Worker installing underground conduit at a construction site"
                width={1000}
                height={650}
                sizes="(max-width: 479px) 90vw, (max-width: 767px) 45vw, 21vw"
              />
            </div>
          </div>
        </div>
      }
      afterQuote={
        <section className={`${styles.faq} ${styles.serviceBodyCopy}`} aria-labelledby="commercial-services-faq">
          <h2 id="commercial-services-faq">FAQs for Commercial Electrical Service in Connecticut</h2>
          <div className={styles.faqQuestions}>
            {faqQuestions.map((question) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>TBD from the client</p>
              </details>
            ))}
          </div>
        </section>
      }
    />
  );
}
