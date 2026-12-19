import Link from "next/link";
import { notFound } from "next/navigation";
import TopBar from "../../../components/TopBar";
import Header from "../../../components/Header";
import CtaBanner from "../../../components/CtaBanner";
import Footer from "../../../components/Footer";
import { phone, phoneLink, serviceDetails } from "../../../data/site";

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
            <b>{item.captionHi}</b>
            <small>{item.captionEn}</small>
          </div>
        </article>
      ))}
    </div>
  );
}

export default async function ServiceDetailPage({ params }) {
  const { slug } = await params;
  const service = serviceDetails.find((s) => s.slug === slug);
  if (!service) notFound();

  const others = serviceDetails.filter((s) => s.slug !== slug);

  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className="service-hero" style={{ backgroundImage: `url("${service.img}")` }}>
          <div className="hero-shade" />
          <div className="wrap service-hero-content">
            <p className="service-breadcrumb">
              <Link href="/">होम / Home</Link> <span>/</span>{" "}
              <Link href="/services">सेवाएं / Services</Link> <span>/</span> {service.en}
            </p>
            <h1>
              {service.icon} {service.hi}
              <span>{service.en}</span>
            </h1>
            <p className="service-hero-lead">{service.taglineHi}</p>
            <p className="service-hero-lead en">{service.taglineEn}</p>
            <div className="hero-actions">
              <a className="button gold-button" href={phoneLink}>
                अभी कॉल करें: {phone}
                <small>Call for Estimate</small>
              </a>
              <Link className="button outline-button" href="/services">
                सभी सेवाएं देखें<small>All Services</small>
              </Link>
            </div>
          </div>
        </section>

        <section className="section-pad service-detail-section">
          <div className="wrap service-detail-grid">
            <div className="service-detail-copy">
              <h2 className="section-title">
                सेवा विवरण <span>| Service Overview</span>
              </h2>
              <p>{service.summaryHi}</p>
              <p>{service.summaryEn}</p>

              <h3 className="service-subhead">
                इस सेवा में शामिल मुख्य कार्य <span>| Key Deliverables</span>
              </h3>
              <ul className="service-highlights">
                {service.highlights.map(([hi, en]) => (
                  <li key={en}>
                    <i>✓</i>
                    <span>
                      {hi}
                      <small>{en}</small>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="service-detail-visual">
              <img src={service.img} alt={service.en} />
              <div className="service-visual-caption">
                <b>
                  {service.hi} — {service.en}
                </b>
                <small>Manvi Construction • Dhanbad &amp; Across Jharkhand</small>
              </div>
            </div>
          </div>
        </section>

        <section className="section-pad places service-gallery-section">
          <div className="jharkhand-motif" aria-hidden="true" />
          <div className="wrap">
            <h2 className="center-title">
              प्रोजेक्ट एवं डिज़ाइन नमूने
              <span>{service.gallerySubEn || "Sample Showcase Gallery (Dummy Images — Ready to Replace)"}</span>
            </h2>
            <GalleryGrid items={service.gallery} />
          </div>
        </section>

        {service.ongoingSection && (
          <section className="section-pad service-ongoing-section">
            <div className="wrap">
              <h2 className="center-title">
                {service.ongoingSection.titleHi}
                <span>{service.ongoingSection.titleEn}</span>
              </h2>
              <GalleryGrid items={service.ongoingSection.items} />
            </div>
          </section>
        )}

        <section className="section-pad service-others-section">
          <div className="wrap">
            <h2 className="center-title">
              अन्य प्रमुख सेवाएं <span>| Explore Other Services</span>
            </h2>
            <div className="services-grid service-others-grid">
              {others.map((s) => (
                <Link className="service-card" key={s.slug} href={`/services/${s.slug}`}>
                  <div className="service-info">
                    <span>{s.icon}</span>
                    <p>
                      {s.hi}
                      <small>{s.en}</small>
                    </p>
                  </div>
                  <img src={s.img} alt={s.en} loading="lazy" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
