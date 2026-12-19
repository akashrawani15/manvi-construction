import Link from "next/link";
import TopBar from "../../components/TopBar";
import Header from "../../components/Header";
import ContactForm from "../../components/ContactForm";
import CtaBanner from "../../components/CtaBanner";
import Footer from "../../components/Footer";
import { address, email, phone, phoneLink } from "../../data/site";

export const metadata = {
  title: "Contact Us | Manvi Construction Jharkhand",
  description:
    "Contact Manvi Construction at Old Area Office Barora, Dhanbad, Jharkhand - 828306 for residential, commercial, industrial construction, interior, exterior, floor design, and renovation quotes.",
};

export default function ContactPage() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <section
          className="service-hero"
          style={{ backgroundImage: 'url("/images/banners/contact-banner.jpg")' }}
        >
          <div className="hero-shade" />
          <div className="wrap service-hero-content">
            <p className="service-breadcrumb">
              <Link href="/">Home / होम</Link> <span>/</span> Contact Us / संपर्क करें
            </p>
            <h1>
              Contact Manvi Construction
              <span>हमसे संपर्क करें</span>
            </h1>
            <p className="service-hero-lead">
              Reach out for site visits, 2D/3D architectural plans, cost estimates, and turnkey project consultation across Jharkhand.
            </p>
            <p className="service-hero-lead en">
              धनबाद व पूरे झारखंड में घर निर्माण, नक्शा, इंटीरियर, एक्सटीरियर और रिनोवेशन के लिए आज ही जुड़ें।
            </p>
          </div>
        </section>

        <section className="section-pad contact-page-section">
          <div className="wrap contact-layout">
            <div className="contact-info-col">
              <h2 className="section-title">
                Direct Contact <span>| संपर्क विवरण</span>
              </h2>
              <div className="contact-info-list">
                <a className="contact-card" href={phoneLink}>
                  <span className="contact-card-icon">☎</span>
                  <div>
                    <b>Phone &amp; WhatsApp <small>फ़ोन और व्हाट्सएप</small></b>
                    <p>{phone}</p>
                    <small>Tap to call directly • कॉल करने के लिए क्लिक करें</small>
                  </div>
                </a>

                <a className="contact-card" href={`mailto:${email}`}>
                  <span className="contact-card-icon">✉</span>
                  <div>
                    <b>Email Address <small>ईमेल पता</small></b>
                    <p>{email}</p>
                    <small>Send plans &amp; inquiries • प्रोजेक्ट प्लान और कोटेशन भेजें</small>
                  </div>
                </a>

                <div className="contact-card">
                  <span className="contact-card-icon">⌖</span>
                  <div>
                    <b>Office Location <small>कार्यालय स्थान</small></b>
                    <p>{address}</p>
                    <small>Serving: Dhanbad, Bokaro, Ranchi, Jamshedpur, Deoghar &amp; across Jharkhand</small>
                  </div>
                </div>

                <div className="contact-card">
                  <span className="contact-card-icon">◷</span>
                  <div>
                    <b>Working Hours <small>कार्य समय</small></b>
                    <p>Mon – Sat: 9:00 AM – 7:00 PM</p>
                    <small>सोमवार – शनिवार: सुबह 9:00 – शाम 7:00 (Site visits by appointment)</small>
                  </div>
                </div>
              </div>
            </div>

            <ContactForm />
          </div>
        </section>

        <section className="section-pad places contact-map-section">
          <div className="jharkhand-motif" aria-hidden="true" />
          <div className="wrap">
            <h2 className="center-title">
              Find Us at Barora, Dhanbad, Jharkhand
              <span>बरोरा, धनबाद, झारखंड में हमारा कार्यालय</span>
            </h2>
            <div className="contact-map-frame">
              <iframe
                title="Manvi Construction Old Area Office Barora Dhanbad Jharkhand Location"
                src="https://www.google.com/maps?q=Old+Area+Office+Barora,Dhanbad,Jharkhand+828306,India&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
            <div className="center">
              <a
                className="button dark-button"
                href="https://www.google.com/maps/search/?api=1&query=Old+Area+Office+Barora,+Dhanbad,+Jharkhand+828306"
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in Google Maps<small>Google Maps पर देखें</small>
              </a>
            </div>
          </div>
        </section>

        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
