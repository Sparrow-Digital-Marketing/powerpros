import Image from "next/image";
import styles from "../commercial-services/commercial.module.css";

export function ResidentialOverviewCopy() {
  return (
    <div className={styles.copy}>
      <div className={styles.serviceBodyCopy}>
        <h2>Professional Residential Electrical Services in Connecticut</h2>
        <p>
          Power Pros Electrical Services provides professional residential electrical services throughout Connecticut, helping homeowners improve the safety, functionality, energy efficiency and appearance of their homes. Based in Meriden, we serve Hartford, New Haven, Waterbury, Middletown, Cheshire, Hamden, Bristol and surrounding communities.
        </p>
        <p>
          Whether you&apos;re building a custom home, renovating an existing property or modernizing your electrical system, our experienced electricians deliver solutions tailored to your needs.
        </p>

        <h2>Comprehensive Residential Electrical Solutions</h2>
        <ul>
          <li><strong>New Home Construction:</strong> Complete electrical system installations for new residential construction, including wiring, outlets, electrical panels, lighting and dedicated circuits.</li>
          <li><strong>Electrical Service Upgrades:</strong> Electrical panel replacements and service capacity upgrades designed to accommodate modern appliances, increased power demands and future home improvements.</li>
          <li><strong>Exterior Lighting:</strong> Professional outdoor lighting installations that enhance curb appeal, property security, landscape features, walkways and outdoor living spaces.</li>
          <li><strong>Interior Lighting:</strong> Customized indoor lighting solutions, including recessed lighting, decorative fixtures, accent lighting, task lighting and energy-efficient LED installations.</li>
        </ul>
      </div>

      <div className={styles.serviceBodyCopy}>
        <h2>Your Trusted Connecticut Residential Electrical Contractor</h2>
        <p>
          Power Pros understands the importance of dependable electrical systems. We prioritize quality workmanship, electrical safety, energy efficiency and attention to detail throughout every project.
        </p>
        <p>
          From small residential improvements to complete electrical installations, our team helps homeowners create comfortable, functional and well-lit living environments.
        </p>
        <p>
          Explore our residential electrical projects to discover our capabilities. Contact us today to discuss your residential electrical needs and request a project estimate.
        </p>
        <div className={styles.wiringPhotos}>
          <Image
            src="/media/residential-electrical-services-001.jpg"
            alt="Power Pros electrician working with hand tools inside a home under renovation"
            width={1000}
            height={650}
            sizes="(max-width: 479px) 90vw, (max-width: 767px) 45vw, 21vw"
          />
          <Image
            src="/media/residential-electrical-services-002.jpg"
            alt="Power Pros crew member carrying conduit past work vans at a construction site"
            width={1000}
            height={650}
            sizes="(max-width: 479px) 90vw, (max-width: 767px) 45vw, 21vw"
          />
        </div>
      </div>
    </div>
  );
}
