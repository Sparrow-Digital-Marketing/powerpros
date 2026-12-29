import { business } from "./business";
import { electricianId, StructuredData, websiteId } from "./structured-data";
import {
  CompanyIntroduction,
  FeaturedServices,
  Footer,
  Header,
  Hero,
  PhotoCarousel,
  ProjectGallery,
  QuoteForm,
  ServiceGrid,
} from "./home-sections";
import { HomeInteractions } from "./home-interactions";

const electricianSchema = {
  "@type": "Electrician",
  "@id": electricianId,
  name: business.name,
  url: business.url,
  telephone: business.phone.international,
  address: { "@type": "PostalAddress", ...business.address },
  areaServed: { "@type": "State", name: "Connecticut" },
  logo: new URL("/media/PowerPros_logo01.png", business.url).href,
  sameAs: Object.values(business.social),
};

const homepageSchema = {
  "@type": "WebPage",
  "@id": business.url + "#webpage",
  url: business.url,
  name: "Commercial Electrical Contractor in Connecticut",
  inLanguage: "en-US",
  isPartOf: { "@id": websiteId },
  mainEntity: { "@id": electricianId },
};

export default function Home() {
  return (
    <div id="page-container">
      <StructuredData nodes={[homepageSchema, electricianSchema]} />
      <div id="et-boc" className="et-boc">
        <Header />
        <div id="et-main-area">
          <main id="main-content">
            <article id="post-16" className="post-16 page type-page status-publish hentry">
              <div className="entry-content">
                <div className="et-l et-l--post">
                  <div className="et_builder_inner_content et_pb_gutters3">
                    <Hero />
                    <FeaturedServices />
                    <PhotoCarousel />
                    <CompanyIntroduction />
                    <ServiceGrid />
                    <QuoteForm />
                    <ProjectGallery />
                  </div>
                </div>
              </div>
            </article>
          </main>
          <Footer />
        </div>
      </div>
      <HomeInteractions />
    </div>
  );
}
