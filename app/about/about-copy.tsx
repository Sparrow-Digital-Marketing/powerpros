import Link from "next/link";
import { business } from "../business";
import styles from "../commercial-services/commercial.module.css";
import { ServiceCopy } from "../service-sections";

const video = {
  src: "https://www.tiktok.com/player/v1/7719730057857518878?rel=0&autoplay=1&force_muted=1",
  title: "Power Pros Electrical Services video on TikTok",
  autoplay: true,
  tiktokUrl: "https://www.tiktok.com/@power.pros.electri8/video/7719730057857518878",
};

export function AboutCopy() {
  return (
    <ServiceCopy video={video} afterVideo={<AboutVideoCopy />}>
      <div className={styles.serviceBodyCopy}>
        <h2>Professionalism. Consistency. Integrity.</h2>
        <p>
          Power Pros Electrical Services, LLC is a locally owned, licensed and insured electrical contracting company based in Meriden, Connecticut. We provide comprehensive commercial and residential electrical services throughout Connecticut and surrounding areas, combining technical expertise, quality craftsmanship and responsive customer service.
        </p>
        <p>
          From complex commercial electrical installations to residential electrical improvements, our team understands that every project represents an investment in the safety, functionality and future of your property. We approach every assignment with professionalism, attention to detail and respect for our customers.
        </p>
        <h2>More Than an Electrical Contractor</h2>
        <p>
          At Power Pros, we believe successful projects begin with strong working relationships. We collaborate with business owners, facility managers, general contractors, property management companies, real estate developers, government agencies and homeowners.
        </p>
        <p>
          Our staff of full-time electricians provides the manpower, equipment and technical knowledge necessary to accommodate projects of varying sizes and complexity. Whether working independently or as an electrical subcontractor, we recognize the importance of communication, scheduling, job site safety and coordination with other trades.
        </p>
        <h2>Commercial Electrical Expertise</h2>
        <p>
          Our comprehensive commercial electrical services support businesses and organizations across a diverse range of industries. We understand the unique electrical requirements of different commercial environments, including:
        </p>
        <ul>
          <li>Health and fitness facilities</li>
          <li>Restaurants and hospitality establishments</li>
          <li>Retail stores and shopping centers</li>
          <li>Corporate offices and commercial buildings</li>
          <li>County and state facilities</li>
          <li>Manufacturing facilities and warehouses</li>
          <li>Real estate development projects</li>
        </ul>
        <p>
          Our capabilities include commercial new construction, electrical service upgrades, tenant improvements, surveillance camera installations, energy-efficient lighting and specialized bucket truck services.
        </p>
      </div>
    </ServiceCopy>
  );
}

function AboutVideoCopy() {
  return (
    <div className={styles.serviceBodyCopy}>
      <h2>Bringing Professional Electrical Services Home</h2>
      <p>
        Homeowners deserve the same level of professionalism and workmanship that commercial customers expect. Our residential electrical services help Connecticut homeowners maintain safe, dependable and efficient electrical systems.
      </p>
      <p>
        From wiring newly constructed homes and upgrading electrical panels to installing interior and exterior lighting, we provide solutions that accommodate modern lifestyles and evolving electrical demands.
      </p>
      <h2>Our Commitment to Quality and Safety</h2>
      <p>
        Electrical work requires knowledge, precision and accountability. Our licensed electricians focus on safe installations, dependable performance and compliance with applicable electrical codes and regulations.
      </p>
      <p>
        We take pride in maintaining organized job sites, communicating with customers and providing competitive pricing without compromising workmanship. Our goal is to build lasting relationships by earning our customers&apos; confidence, one project at a time.
      </p>
      <h2>Proudly Serving Connecticut</h2>
      <p>
        With operations in Meriden and Wallingford, Power Pros Electrical Services serves communities throughout Connecticut, including Hartford, New Haven, Waterbury, Middletown, Cheshire, Hamden, Bristol, New Britain, Bridgeport, Stamford, Norwalk, Danbury, Milford, Fairfield and surrounding towns.
      </p>
      <p>
        From commercial construction in Connecticut&apos;s largest cities to residential improvements in its smaller communities, we bring professional electrical services directly to our customers.
      </p>
      <h2>Powering Businesses, Homes and Communities</h2>
      <p>
        At Power Pros Electrical Services, our reputation is built on the work we perform and the relationships we develop. We understand that our success depends on the success and satisfaction of our customers.
      </p>
      <p>Explore our <Link href="/projects">electrical contracting projects</Link> to learn more about our capabilities and the industries we serve.</p>
      <p>
        Whether you are planning a new development, renovating a commercial property or improving your home&apos;s electrical system, we are ready to help.
      </p>
      <p><a href="#quote">Contact us today</a> or call <a href={`tel:${business.phone.international}`}>{business.phone.display}</a> to discuss your next electrical project.</p>
    </div>
  );
}
