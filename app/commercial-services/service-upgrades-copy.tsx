import styles from "./commercial.module.css";

const formatServices = new Intl.ListFormat("en-US", { style: "long", type: "conjunction" });

export function ServiceUpgradesCopy({
  serviceCatalog,
}: {
  serviceCatalog: { title: string; items: readonly string[] };
}) {
  return (
    <div className={styles.copy}>
      <div className={styles.serviceBodyCopy}>
        <h2>Professional Electrical Panel Upgrades for Commercial Properties</h2>
        <p>
          As businesses grow, their electrical demands increase. Outdated electrical panel boxes, insufficient electrical capacity, and aging circuit breakers can compromise safety, productivity, and operational reliability. Our professional commercial electricians provide electrical service upgrades, electrical panel replacements, and power distribution solutions for businesses throughout Connecticut.
        </p>
        <p>
          Whether your commercial property requires increased amperage, additional circuits, upgraded breaker panels, or a complete electrical service replacement, we develop solutions that accommodate your current and future electrical requirements.
        </p>
        <h2>Electrical Panel Upgrades for Every Industry</h2>
        <p>
          Different commercial environments have unique electrical demands. Our commercial electrical services address the requirements of a wide range of facilities, including:
        </p>
        <p>
          <strong>Healthcare Facilities:</strong> Reliable electrical distribution for medical equipment, diagnostic systems, lighting, and essential building operations.
        </p>
        <p>
          <strong>Health and Fitness Centers:</strong> Increased electrical capacity for exercise equipment, HVAC systems, locker rooms, and specialized amenities.
        </p>
        <p>
          <strong>Restaurants:</strong> Electrical panel upgrades supporting commercial kitchen equipment, refrigeration, ventilation, and dining areas.
        </p>
        <p>
          <strong>Retail Locations:</strong> Expanded electrical capacity for merchandise displays, lighting, security systems, and point-of-sale equipment.
        </p>
        <p>
          <strong>Business Offices:</strong> Modern electrical distribution supporting computer networks, workstations, communications equipment, and building systems.
        </p>
        <p>
          <strong>Amtrak and Transportation Facilities:</strong> Electrical infrastructure upgrades supporting passenger facilities, administrative offices, maintenance areas, and operational equipment.
        </p>
      </div>
      <div className={styles.serviceBodyCopy}>
        <h2>{serviceCatalog.title}</h2>
        <p>
          Our commercial electricians evaluate existing electrical panels, calculate electrical loads, identify potential safety concerns, and recommend appropriate service upgrades. Services include {formatServices.format(serviceCatalog.items)}.
        </p>
        <p>
          We prioritize compliance with applicable Connecticut electrical codes and National Electrical Code (NEC) requirements while coordinating installations to minimize business interruptions.
        </p>
        <h2>Connecticut Commercial Electrical Contractors</h2>
        <p>
          From Hartford, New Haven, and Bridgeport to Stamford, Waterbury, Danbury, Norwalk, and surrounding Connecticut communities, our commercial electrical services help businesses maintain safe, dependable electrical infrastructure.
        </p>
        <p>
          Investing in a professional electrical panel upgrade can improve operational reliability, reduce electrical hazards, and provide the capacity needed for future business expansion. Contact us today to discuss your commercial electrical service upgrade and schedule an assessment of your existing electrical infrastructure.
        </p>
      </div>
    </div>
  );
}
