import styles from "../commercial-services/commercial.module.css";

export function ResidentialInteriorLightingCopy({
  serviceCatalog,
}: {
  serviceCatalog: { title: string; items: readonly string[] };
}) {
  return (
    <div className={styles.copy}>
      <div className={styles.serviceBodyCopy}>
        <h2>Residential Interior Lighting Services in Connecticut</h2>
        <p>
          Power Pros Electrical Services provides professional residential interior lighting installation, upgrades and electrical wiring solutions throughout Connecticut. Based in Meriden, CT, we help homeowners enhance the appearance, functionality, comfort and energy efficiency of their living spaces with customized lighting solutions.
        </p>
        <p>
          From contemporary homes in Cheshire, Wallingford and Southington to traditional residences in Middletown, Farmington, West Hartford, New Haven and surrounding Connecticut communities, our electrical professionals provide lighting solutions tailored to your home&apos;s architecture, interior design and everyday needs.
        </p>

        <h2>{serviceCatalog.title}</h2>
        <p>
          Whether you are remodeling your kitchen, renovating your bathroom, finishing a basement or building a new home, Power Pros offers comprehensive residential lighting services, including:
        </p>
        <ul>
          {serviceCatalog.items.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <p>
          Our team can also coordinate lighting installations with residential new construction electrical services, ensuring your electrical infrastructure accommodates your lighting requirements.
        </p>
      </div>

      <div className={styles.serviceBodyCopy}>
        <h2>Energy-Efficient LED Lighting and Electrical Upgrades</h2>
        <p>
          Modern interior lighting can significantly improve household energy efficiency while reducing electricity costs. According to the U.S. Department of Energy, LED lighting offers superior energy efficiency and a longer operational lifespan than traditional incandescent lighting.
        </p>
        <p>
          Power Pros helps Connecticut homeowners modernize outdated lighting systems with energy-efficient fixtures, automated controls and dimmable lighting solutions. For older homes requiring additional electrical capacity, our residential electrical service upgrades can help accommodate modern lighting and household electrical demands.
        </p>

        <h2>Customized Lighting for Every Room</h2>
        <p>
          Effective interior lighting combines ambient, task and accent lighting to create comfortable, inviting and functional living environments. From illuminating kitchen workspaces to highlighting architectural features, we help homeowners achieve the right balance of brightness, atmosphere and practicality.
        </p>
        <p>
          Complement your indoor improvements with our professional residential exterior lighting services for a cohesive lighting solution throughout your property.
        </p>

        <h2>Your Connecticut Residential Lighting Professionals</h2>
        <p>
          Power Pros is committed to quality workmanship, electrical safety and dependable customer service. Explore our residential electrical projects to discover our capabilities.
        </p>
        <p>
          Contact us today to discuss your residential interior lighting project and request an estimate.
        </p>
      </div>
    </div>
  );
}
