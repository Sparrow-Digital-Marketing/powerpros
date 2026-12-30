import type { CommercialInteriorLighting } from "./content";
import styles from "./commercial.module.css";

const formatServices = new Intl.ListFormat("en-US", { style: "long", type: "conjunction" });

export function InteriorLightingCopy({
  serviceCatalog,
}: {
  serviceCatalog: CommercialInteriorLighting["serviceCatalog"];
}) {
  return (
    <div className={styles.copy}>
      <div className={styles.serviceBodyCopy}>
        <h2>Commercial Interior Lighting in Connecticut</h2>
        <p>
          Professional commercial interior lighting improves workplace safety, employee productivity, customer experiences, and energy efficiency. Power Pros provides commercial lighting installation, replacement, and LED lighting upgrades for businesses throughout Connecticut. Our licensed electricians work with business owners, facility managers, developers, and general contractors to deliver dependable lighting solutions tailored to each commercial environment.
        </p>
        <p>
          Whether your project involves commercial new construction, tenant improvements, facility renovations, or upgrading outdated lighting systems, our team delivers professional electrical installations designed for long-term performance.
        </p>

        <h2>Interior Lighting Solutions for Every Industry</h2>
        <p>
          Different commercial environments require specialized lighting solutions that balance functionality, appearance, safety, and operational efficiency.
        </p>
        <ul>
          <li><strong>Healthcare Facilities:</strong> Interior lighting for medical offices, examination rooms, treatment areas, waiting rooms, and healthcare facilities.</li>
          <li><strong>Fitness Centers:</strong> High-performance lighting for exercise areas, fitness studios, locker rooms, and recreational spaces.</li>
          <li><strong>Restaurants:</strong> Ambient dining room lighting, decorative fixtures, accent lighting, and functional commercial kitchen lighting.</li>
          <li><strong>Retail Locations:</strong> Merchandise display lighting, track lighting, showroom illumination, and energy-efficient fixtures that enhance the customer shopping experience.</li>
          <li><strong>Business Offices:</strong> Comfortable, productive workplace lighting for conference rooms, workstations, reception areas, and common spaces.</li>
        </ul>
      </div>

      <div className={styles.serviceBodyCopy}>
        <h2>{serviceCatalog.title}</h2>
        <p>
          Upgrading outdated fluorescent and incandescent fixtures to modern LED lighting can reduce electricity consumption and ongoing maintenance expenses. The U.S. Department of Energy identifies advanced lighting technologies and controls as valuable opportunities for commercial building energy savings.
        </p>
        <p>
          Our commercial electricians provide lighting solutions incorporating {formatServices.format(serviceCatalog.items)}. We also provide commercial electrical service upgrades and exterior lighting installations to support comprehensive property improvements.
        </p>

        <h2>Your Connecticut Commercial Lighting Contractor</h2>
        <p>
          Based in Meriden, Power Pros serves commercial properties throughout Connecticut, including Hartford, New Haven, Stamford, Bridgeport, Waterbury, Norwalk, Danbury, Greenwich, Milford, Bristol, and surrounding communities.
        </p>
        <p>
          Our electricians prioritize quality workmanship, dependable scheduling, electrical safety, and compliance with applicable building codes. We coordinate installations to minimize disruptions to your daily business operations.
        </p>
        <p>
          From individual fixture replacements to complete commercial lighting system installations, Power Pros is committed to helping businesses create brighter, safer, more attractive, and energy-efficient commercial environments.
        </p>
        <p>
          Contact us today to discuss your commercial interior lighting requirements, project specifications, and installation schedule.
        </p>
      </div>
    </div>
  );
}
