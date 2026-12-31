import Link from "next/link";
import { business } from "../business";
import { commercialMetadata, CommercialPage } from "./commercial-page";
import { commercialServicePath } from "./content";
import styles from "./commercial.module.css";

export const metadata = commercialMetadata();

export default function CommercialServicesPage() {
  return (
    <CommercialPage
      body={
        <div className={styles.copy}>
          <div className={styles.serviceBodyCopy}>
            <h2>Professional Commercial Electrical Services in Connecticut</h2>
            <p>
              Power Pros Electrical Services provides comprehensive commercial electrical solutions for businesses, property owners, general contractors, and real estate developers throughout Connecticut. Based in Meriden, our team serves Hartford, New Haven, Waterbury, Middletown, Bridgeport, Stamford, Danbury, Norwalk, and surrounding communities.
            </p>
            <h2>Comprehensive Commercial Electrical Solutions</h2>
            <p>
              From initial construction to electrical system modernization, our commercial electricians deliver dependable solutions designed to support safety, energy efficiency, and business growth.
            </p>
            <ul>
              <li>
                <strong><Link href={commercialServicePath("new-build")}>Commercial New Construction:</Link></strong>{" "}
                Complete electrical infrastructure, wiring, power distribution, and electrical installations for new commercial buildings.
              </li>
              <li>
                <strong><Link href={commercialServicePath("service-upgrades")}>Commercial Service Upgrades:</Link></strong>{" "}
                Electrical panel replacements, increased electrical capacity, and modernized power distribution systems.
              </li>
              <li>
                <strong><Link href={commercialServicePath("bucket-truck")}>Commercial Bucket Truck Services:</Link></strong>{" "}
                Elevated electrical installations, parking lot lighting, illuminated signage, and maintenance.
              </li>
              <li>
                <strong><Link href={commercialServicePath("surveillance-camera-installation")}>Surveillance Camera Installation:</Link></strong>{" "}
                Professional security camera installations that help protect employees, customers, equipment, and commercial properties.
              </li>
              <li>
                <strong><Link href={commercialServicePath("exterior-lighting")}>Commercial Exterior Lighting:</Link></strong>{" "}
                Energy-efficient outdoor lighting solutions that enhance property appearance, visibility, accessibility, and security.
              </li>
              <li>
                <strong><Link href={commercialServicePath("interior-lighting")}>Commercial Interior Lighting:</Link></strong>{" "}
                Customized lighting installations and LED upgrades that improve workplace productivity, customer experiences, and energy efficiency.
              </li>
            </ul>
          </div>
          <div className={styles.serviceBodyCopy}>
            <h2>Electrical Expertise Across Multiple Industries</h2>
            <p>
              We provide commercial electrical services for healthcare facilities, fitness centers, restaurants, retail stores, business offices, industrial facilities, government buildings, and commercial developments.
            </p>
            <p>
              Our commitment to quality workmanship, electrical safety, code compliance, and professional project coordination helps Connecticut businesses maintain reliable electrical infrastructure while minimizing operational disruptions.
            </p>
            <p>
              Choose Power Pros Electrical Services for your next commercial electrical installation, renovation, or infrastructure upgrade. Call{" "}
              <a href={`tel:${business.phone.international}`}>{business.phone.display}</a> today to discuss your project requirements and request a quote.
            </p>
          </div>
        </div>
      }
    />
  );
}
