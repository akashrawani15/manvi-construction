import Link from "next/link";
import { serviceDetails } from "../data/site";

export default function AboutServices() {
  return (
    <section className="about-services section-pad">
      <div className="wrap about-layout">
        <article id="about" className="about">
          <h2 className="section-title">
            हमारे बारे में <span>| About Manvi Construction</span>
          </h2>
          <p>
            Manvi Construction, झारखंड की एक विश्वसनीय निर्माण कंपनी है, जो आवासीय, वाणिज्यिक, औद्योगिक और इंटीरियर परियोजनाओं में उत्कृष्ट निर्माण सेवाएं प्रदान करती है।
          </p>
          <p>
            Manvi Construction is a trusted construction company in Jharkhand, delivering excellence in residential, commercial, industrial and interior projects.
          </p>
          <a className="button dark-button" href="#why-us">
            और जानें<small>Read More</small>
          </a>
          <img className="about-watermark" src="/logo/manvi-full.png" alt="" aria-hidden="true" />
        </article>
        <div id="services" className="services">
          <h2 className="section-title">
            हमारी सेवाएं <span>| Our Services</span>
          </h2>
          <div className="services-grid">
            {serviceDetails.map((s) => (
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
      </div>
    </section>
  );
}
