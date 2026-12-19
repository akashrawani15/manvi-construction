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
              <Link href="/">होम / Home</Link> <span>/</span> हमारी सेवाएं / Our Services
            </p>
            <h1>
              हमारी संपूर्ण निर्माण सेवाएं
              <span>Complete Construction &amp; Design Services</span>
            </h1>
            <p className="service-hero-lead">
              झारखंड में घर, शोरूम, इंडस्ट्रियल शेड, इंटीरियर और रिनोवेशन के लिए एक भरोसेमंद समाधान।
            </p>
            <div className="hero-actions">
              <a className="button gold-button" href={phoneLink}>
                मुफ़्त सलाह लें<small>Book Free Consultation</small>
              </a>
            </div>
          </div>
        </section>

        <section className="section-pad services-overview">
          <div className="wrap">
            <h2 className="center-title">
              अपनी आवश्यकता के अनुसार सेवा चुनें
              <span>Select a Service to Explore Details &amp; Sample Gallery</span>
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
                      {s.hi}
                      <small>{s.en}</small>
                    </h3>
                    <p>{s.summaryHi}</p>
                    <p className="service-en-copy">{s.summaryEn}</p>
                    <Link href={`/services/${s.slug}`} className="button gold-button service-read-btn">
                      विस्तार से देखें<small>Explore Service →</small>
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
