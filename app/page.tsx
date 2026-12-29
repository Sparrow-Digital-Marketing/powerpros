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

export default function Home() {
  return (
    <div id="page-container">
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
