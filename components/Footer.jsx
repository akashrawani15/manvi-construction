import Link from "next/link";
import { address, menu, serviceDetails, phone, phoneLink, email } from "../data/site";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <BrandLogo dark />
          <p>Building Quality, Building Trust.</p>
        </div>
        <div>
          <h3>Quick Links</h3>
          {menu.map(([, en, id]) => (
            <Link
              className="footer-link"
              href={id === "services" ? "/services" : id === "contact" ? "/contact" : `/#${id}`}
              key={id}
            >
              {en}
            </Link>
          ))}
        </div>
        <div>
          <h3>Our Services</h3>
          {serviceDetails.map((s) => (
            <Link className="footer-link" href={`/services/${s.slug}`} key={s.slug}>
              {s.en}
            </Link>
          ))}
        </div>
        <div>
          <h3>Contact Info</h3>
          <p className="contact-line">⌖ {address}</p>
          <a className="contact-line" href={phoneLink}>
            ☎ {phone}
          </a>
          <a className="contact-line" href={`mailto:${email}`}>
            ✉ {email}
          </a>
          <a className="contact-line" href="https://www.manviconstruction.com">
            ◎ www.manviconstruction.com
          </a>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>© 2026 Manvi Construction. All Rights Reserved.</span>
        <span>
          Designed with <b>♥</b> in Jharkhand • Developed by Akash Rawani (
          <a href="tel:+917782095963">☎ 7782095963</a>)
        </span>
      </div>
    </footer>
  );
}
