import Link from "next/link";
import { notFound } from "next/navigation";
import TopBar from "../../../components/TopBar";
import Header from "../../../components/Header";
import CtaBanner from "../../../components/CtaBanner";
import Footer from "../../../components/Footer";
import { address, phone, phoneLink, serviceDetails } from "../../../data/site";

export function generateStaticParams() {
  return serviceDetails.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = serviceDetails.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.en} | Manvi Construction Jharkhand`,
    description: service.summaryEn,
  };
}

function GalleryGrid({ items }) {
  return (
    <div className="service-gallery-grid">
      {items.map((item, idx) => (
        <article className="service-gallery-card" key={`${item.img}-${idx}`}>
          <img
            className={item.contain ? "contain" : undefined}
            src={item.img}
            alt={item.captionEn}
            loading="lazy"
          />
          <div className="service-gallery-caption">
            <b>{item.captionEn}</b>
            <small>{item.captionHi}</small>
          </div>
        </article>
      ))}
    </div>
  );
}

function DesignWorkCard({ item, tone }) {
  return (
    <article className="design-work-card">
      <div className="design-work-media">
        <span className={`design-work-badge ${tone}`}>{item.badge}</span>
        <img src={item.img} alt={item.titleEn} loading="lazy" />
      </div>
      <div className="design-work-caption">
        <b>{item.titleEn}</b>
        <small>{item.titleHi}</small>
      </div>
    </article>
  );
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = serviceDetails.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className="service-hero" style={{ backgroundImage: `url("${service.heroImg || service.img}")` }}>
          <div className="hero-shade" />
          <div className="wrap service-hero-content">
            <p className="service-breadcrumb">
              <Link href="/">Home / होम</Link> <span>/</span>{" "}
              <Link href="/services">Services / सेवाएं</Link> <span>/</span> {service.en}
            </p>
            <h1>
              {service.icon} {service.en}
              <span>{service.hi}</span>
            </h1>
            <p className="service-hero-lead">{service.taglineEn}</p>
            <p className="service-hero-lead en">{service.taglineHi}</p>
            <div className="hero-actions">
              <a className="button gold-button" href={phoneLink}>
                Call Now: {phone}
                <small>अभी कॉल करें • Free Estimate</small>
              </a>
              <Link className="button outline-button" href="/services">
                All Services<small>सभी सेवाएं देखें</small>
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad service-detail-section">
          <div className="wrap service-detail-grid">
            <div className="service-detail-copy">
              <h2 className="section-title">
                Service Overview <span>| सेवा विवरण</span>
              </h2>
              <p>{service.summaryEn}</p>
              <p>{service.summaryHi}</p>

              <h3 className="service-subhead">
                Key Deliverables <span>| इस सेवा में शामिल मुख्य कार्य</span>
              </h3>
              <ul className="service-highlights">
                {service.highlights.map(([hi, en]) => (
                  <li key={en}>
                    <i>✓</i>
                    <span>
                      {en}
                      <small>{hi}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-detail-visual">
              <img
                className={service.containVisual ? "contain" : undefined}
                src={service.img}
                alt={service.en}
              />
              <div className="service-visual-caption">
                <b>
                  {service.en} — {service.hi}
                </b>
                <small>Manvi Construction • {address}</small>
              </div>
            </div>
          </div>
        </section>

        {service.designToWork && (
          <section className="section-pad places design-work-section">
            <div className="jharkhand-motif" aria-hidden="true" />
            <div className="wrap">
              <h2 className="center-title">
                {service.designToWork.titleEn}
                <span>{service.designToWork.titleHi}</span>
              </h2>
              <p className="design-work-sub">{service.designToWork.subtitleEn}</p>
              <div className="design-work-list">
                {service.designToWork.pairs.map((pair) => (
                  <div className="design-work-grid" key={pair.design.img}>
                    <DesignWorkCard item={pair.design} tone="gold" />
                    <div className="design-work-arrow" aria-hidden="true">
                      <span>→</span>
                    </div>
                    <DesignWorkCard item={pair.work} tone="dark" />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className={`section-pad ${service.designToWork ? "service-ongoing-section" : "places"} service-gallery-section`}>
          {!service.designToWork && <div className="jharkhand-motif" aria-hidden="true" />}
          <div className="wrap">
            <h2 className="center-title">
              {service.gallerySubEn || "Sample Showcase Gallery (Dummy Images — Ready to Replace)"}
              <span>प्रोजेक्ट एवं डिज़ाइन नमूने</span>
            </h2>
            <GalleryGrid items={service.gallery} />
          </div>
        </section>

        {service.ongoingSection && (
          <section className={`section-pad ${service.designToWork ? "places" : "service-ongoing-section"}`}>
            <div className="wrap">
              <h2 className="center-title">
                {service.ongoingSection.titleEn}
                <span>{service.ongoingSection.titleHi}</span>
              </h2>
              <GalleryGrid items={service.ongoingSection.items} />
            </div>
          </section>
        )}

        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
