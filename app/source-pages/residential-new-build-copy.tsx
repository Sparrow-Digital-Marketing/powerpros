import styles from "../commercial-services/commercial.module.css";

export function ResidentialNewBuildCopy({ services }: { services: readonly string[] }) {
  return (
    <div className={styles.copy}>
      <div className={styles.serviceBodyCopy}>
        <p>Our residential new construction electrical services include:</p>
        <ul>
          {services.map((service) => <li key={service}>{service}</li>)}
        </ul>
        <p>
          Explore our residential new construction electrical projects for examples of professional electrical installations.
        </p>
      </div>

      <div className={styles.serviceBodyCopy}>
        <h2>Electrical Systems Built for Today&apos;s Lifestyle</h2>
        <p>
          Modern homes require electrical systems capable of supporting advanced appliances, home offices, entertainment systems, heating and cooling equipment, and emerging technologies. Proper electrical planning during construction can help minimize the need for future residential electrical service upgrades.
        </p>
        <p>
          Our electricians focus on quality workmanship and installations that meet applicable Connecticut State Building Code and National Electrical Code (NEC) requirements.
        </p>

        <h2>Your Trusted Connecticut Residential Electrical Contractor</h2>
        <p>
          Whether you are building a custom home in Greenwich, developing residential properties in central Connecticut, or constructing a single-family home in New Haven County, Power Pros delivers dependable electrical solutions.
        </p>
        <p>
          We coordinate with construction professionals to support project schedules, maintain clear communication, and address electrical requirements throughout every construction phase.
        </p>
        <p>
          View our residential electrical project gallery to discover the possibilities for your new home.
        </p>
        <p>
          Contact us today to discuss your residential construction project and request a professional electrical installation estimate.
        </p>
      </div>
    </div>
  );
}
