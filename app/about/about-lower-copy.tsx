import Link from "next/link";
import { business } from "../business";
import styles from "../commercial-services/commercial.module.css";

export function AboutLowerCopy() {
  return (
    <div className={styles.copy}>
      <div className={styles.serviceBodyCopy}>
        <h2>Proudly Serving Connecticut</h2>
        <p>
          With operations in Meriden and Wallingford, Power Pros Electrical Services serves communities throughout Connecticut, including Hartford, New Haven, Waterbury, Middletown, Cheshire, Hamden, Bristol, New Britain, Bridgeport, Stamford, Norwalk, Danbury, Milford, Fairfield and surrounding towns.
        </p>
        <p>
          From commercial construction in Connecticut&apos;s largest cities to residential improvements in its smaller communities, we bring professional electrical services directly to our customers.
        </p>
      </div>
      <div className={styles.serviceBodyCopy}>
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
    </div>
  );
}
