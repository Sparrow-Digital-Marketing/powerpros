import styles from "../commercial-services/commercial.module.css";

const questions = [
  {
    question: "What residential electrical services does Power Pros provide in Connecticut?",
    answer: "Power Pros Electrical Services provides residential electrical installations for new home construction, electrical service and panel upgrades, interior lighting and exterior lighting. We help Connecticut homeowners modernize their electrical systems, improve lighting, accommodate increased electrical demands and enhance the functionality of their homes.",
  },
  {
    question: "When should I upgrade my home's electrical panel?",
    answer: "Homeowners should consider an electrical service upgrade when circuit breakers frequently trip, electrical capacity is insufficient, or new appliances, home additions, electric vehicle chargers or heating systems increase power demands. A professional electrician can evaluate your existing electrical panel and recommend appropriate improvements based on your home's requirements.",
  },
  {
    question: "Does Power Pros provide electrical wiring for new home construction in Connecticut?",
    answer: "Yes. Power Pros provides new home construction electrical services for homeowners, builders and general contractors throughout its Connecticut service area. Services include electrical system planning, wiring, electrical panels, outlets, dedicated circuits and lighting installations designed to meet applicable electrical codes and household requirements.",
  },
  {
    question: "Can a residential electrician install both interior and exterior lighting?",
    answer: "Yes. Power Pros provides professional interior lighting and exterior lighting installations. Solutions can include recessed lighting, decorative fixtures, kitchen lighting, landscape lighting, security lighting, pathway lighting and energy-efficient LED fixtures. Professionally installed lighting improves home functionality, visibility, security and curb appeal.",
  },
  {
    question: "Do residential electrical installations require permits in Connecticut?",
    answer: "Many residential electrical projects in Connecticut require permits and inspections, particularly new construction, electrical service upgrades and significant wiring modifications. Requirements vary by project and municipality. Homeowners should work with a properly licensed electrical contractor and consult their local building department. Additional licensing information is available through the Connecticut Department of Consumer Protection.",
  },
];

export function ResidentialOverviewFaq() {
  return (
    <section className={`${styles.faq} ${styles.serviceBodyCopy}`} aria-labelledby="residential-services-faq">
      <h2 id="residential-services-faq">FAQs for Residential Electrical Services in Connecticut</h2>
      <div className={styles.faqQuestions}>
        {questions.map(({ question, answer }) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
