import Link from "next/link";
import TopBar from "../../components/TopBar";
import Header from "../../components/Header";
import CtaBanner from "../../components/CtaBanner";
import Footer from "../../components/Footer";
import { serviceDetails, phoneLink } from "../../data/site";

export const metadata = {
  title: "Our Services | Manvi Construction Jharkhand",
  description:
    "Explore Residential, Commercial, Industrial Construction, Interior Design, and Renovation services by Manvi Construction in Jharkhand.",
};

export default function ServicesIndexPage() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section className="service-hero" style={{ backgroundImage: 'url("/images/hero/jharkhand-industrial.jpg")' }}>
          <div className="hero-shade" />
          <div className="wrap service-hero-content">
            <p className="service-breadcrumb">
              <Link href="/">Home / होम</Link> <span>/</span> Our Services / हमारी सेवाएं
            </p>
            <h1>
              Complete Construction &amp; Design Services
              <span>हमारी संपूर्ण निर्माण सेवाएं</span>
            </h1>
            <p className="service-hero-lead">
              Trusted end-to-end solutions in Jharkhand for residential, commercial, industrial, interior, exterior &amp; renovation projects.
            </p>
            <p className="service-hero-lead en">
              झारखंड में घर, शोरूम, इंडस्ट्रियल शेड, इंटीरियर, एक्सटीरियर और रिनोवेशन के लिए एक भरोसेमंद समाधान।
            </p>
            <div className="hero-actions">
              <a className="button gold-button" href={phoneLink}>
                Book Free Consultation<small>मुफ़्त सलाह लें</small>
              </a>
            </div>
          </div>
        </section>

        <section className="section-pad services-overview">
          <div className="wrap">
            <h2 className="center-title">
              Select a Service to Explore Details &amp; Sample Gallery
              <span>अपनी आवश्यकता के अनुसार सेवा चुनें</span>
            </h2>
            <div className="service-index-grid">
              {serviceDetails.map((s) => (
                <article className="service-index-card" key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="service-index-thumb">
                    <img src={s.img} alt={s.en} />
                    <span className="service-index-badge">{s.icon}</span>
                  </Link>
                  <div className="service-index-body">
                    <h3>
                      {s.en}
                      <small>{s.hi}</small>
                    </h3>
                    <p>{s.summaryEn}</p>
                    <p className="service-en-copy">{s.summaryHi}</p>
                    <Link href={`/services/${s.slug}`} className="button gold-button service-read-btn">
                      Explore Service →<small>विस्तार से देखें</small>
                    </Link>
                  </div>
                </article>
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
