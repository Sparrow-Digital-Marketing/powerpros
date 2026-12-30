import styles from "../commercial-services/commercial.module.css";

export function ResidentialExteriorLightingCopy({
  serviceCatalog,
}: {
  serviceCatalog: { title: string; items: readonly string[] };
}) {
  return (
    <div className={styles.copy}>
      <div className={styles.serviceBodyCopy}>
        <h2>Professional Residential Exterior Lighting in Connecticut</h2>
        <p>
          Enhance your home&apos;s appearance, safety, security, and functionality with professional residential exterior lighting installation from Power Pros Electrical Services. Our licensed electricians provide dependable outdoor lighting solutions designed to complement your home&apos;s architecture, improve visibility, and extend the enjoyment of your outdoor living spaces.
        </p>
        <p>
          Based in Meriden, Connecticut, Power Pros provides residential electrical services for homeowners throughout central Connecticut and surrounding communities, including Cheshire, Wallingford, Southington, Middletown, Berlin, New Haven, Hartford, West Hartford, Farmington, Glastonbury, and Waterbury.
        </p>

        <h2>{serviceCatalog.title}</h2>
        <p>
          Whether you are improving an existing property or planning the electrical system for a new residential construction project, our electricians can help develop an exterior lighting solution tailored to your property.
        </p>
        <p>Residential exterior lighting solutions include:</p>
        <ul>
          {serviceCatalog.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p>Explore our residential electrical projects to learn more about our electrical installation capabilities.</p>
      </div>

      <div className={styles.serviceBodyCopy}>
        <h2>Energy-Efficient Outdoor Lighting Solutions</h2>
        <p>
          Modern LED exterior lighting can reduce electricity consumption, lower maintenance requirements, and provide dependable illumination throughout Connecticut&apos;s changing seasons. The U.S. Department of Energy recommends energy-efficient outdoor lighting combined with timers, motion sensors, and other lighting controls to minimize unnecessary energy consumption.
        </p>
        <p>
          Power Pros can also evaluate your home&apos;s electrical capacity and recommend electrical service upgrades when necessary to accommodate additional outdoor electrical demands.
        </p>

        <h2>Trusted Residential Lighting Electricians in Connecticut</h2>
        <p>
          From traditional New England homes in Cheshire and Farmington to contemporary residences in Hartford, Fairfield, and along the Connecticut shoreline, professionally installed exterior lighting creates welcoming, attractive, and functional outdoor environments.
        </p>
        <p>
          Our electricians prioritize proper wiring, weather-rated fixtures, electrical safety, and applicable electrical code requirements.
        </p>
        <p>
          Combine your outdoor lighting improvements with our residential interior lighting services for a coordinated lighting solution throughout your home.
        </p>
        <p>
          Contact us today to discuss your residential exterior lighting project and request an estimate.
        </p>
      </div>
    </div>
  );
}
