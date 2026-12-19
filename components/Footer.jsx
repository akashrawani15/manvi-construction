import Link from "next/link";
import { menu, serviceDetails, phone, phoneLink, email } from "../data/site";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <BrandLogo dark />
          <p>
            गुणवत्ता के साथ निर्माण,
            <br />
            विश्वास के साथ संबंध।
            <small>Building Quality, Building Trust.</small>
          </p>
        </div>
        <div>
          <h3>
            त्वरित लिंक <span>| Quick Links</span>
          </h3>
          {menu.map(([hi, en, id]) => (
            <Link className="footer-link" href={id === "services" ? "/services" : `/#${id}`} key={id}>
              {hi}
              <small>{en}</small>
            </Link>
          ))}
        </div>
        <div>
          <h3>
            हमारी सेवाएं <span>| Our Services</span>
          </h3>
          {serviceDetails.map((s) => (
            <Link className="footer-link" href={`/services/${s.slug}`} key={s.slug}>
              {s.hi}
              <small>{s.en}</small>
            </Link>
          ))}
        </div>
        <div>
          <h3>
            संपर्क जानकारी <span>| Contact Info</span>
          </h3>
          <p className="contact-line">
            ⌖ धनबाद, झारखंड, भारत
            <small>Dhanbad, Jharkhand, India</small>
          </p>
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
          Designed with <b>♥</b> in Jharkhand
        </span>
      </div>
    </footer>
  );
}
