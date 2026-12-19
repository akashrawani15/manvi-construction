"use client";
import { useState } from "react";
import { email, serviceDetails } from "../data/site";

const initial = {
  name: "",
  phone: "",
  city: "Dhanbad (धनबाद)",
  service: serviceDetails[0]?.en || "Residential Construction",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState(initial);
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (submitted) setSubmitted(false);
  };

  const summaryText = `Hello Manvi Construction,\nName: ${form.name}\nPhone: ${form.phone}\nCity: ${form.city}\nService: ${form.service}\nDetails: ${form.message || "Project consultation requested"}`;
  const whatsappUrl = `https://wa.me/919546879098?text=${encodeURIComponent(summaryText)}`;
  const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(`New Inquiry: ${form.service} - ${form.name}`)}&body=${encodeURIComponent(summaryText)}`;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-form-box">
      <h2 className="section-title">
        Request a Free Quote <span>| निःशुल्क परामर्श प्राप्त करें</span>
      </h2>
      <p className="contact-form-intro">
        Share your project details below — our team will reach out shortly.
      </p>
      <form className="contact-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label>
            <span>Full Name * <small>आपका नाम</small></span>
            <input
              type="text"
              required
              placeholder="e.g. Rajesh Kumar"
              value={form.name}
              onChange={update("name")}
            />
          </label>
          <label>
            <span>Phone / WhatsApp * <small>मोबाइल नंबर</small></span>
            <input
              type="tel"
              required
              placeholder="e.g. +91 98XXXXXXXX"
              value={form.phone}
              onChange={update("phone")}
            />
          </label>
        </div>

        <div className="form-row">
          <label>
            <span>City in Jharkhand <small>शहर / जिला</small></span>
            <select value={form.city} onChange={update("city")}>
              <option value="Dhanbad (धनबाद)">Dhanbad (धनबाद)</option>
              <option value="Bokaro (बोकारो)">Bokaro (बोकारो)</option>
              <option value="Ranchi (रांची)">Ranchi (रांची)</option>
              <option value="Jamshedpur (जमशेदपुर)">Jamshedpur (जमशेदपुर)</option>
              <option value="Deoghar (देवघर)">Deoghar (देवघर)</option>
              <option value="Hazaribagh / Giridih (हजारीबाग / गिरिडीह)">Hazaribagh / Giridih (हजारीबाग / गिरिडीह)</option>
              <option value="Other Jharkhand (अन्य झारखंड क्षेत्र)">Other Jharkhand (अन्य झारखंड क्षेत्र)</option>
            </select>
          </label>
          <label>
            <span>Service Needed <small>सेवा चुनें</small></span>
            <select value={form.service} onChange={update("service")}>
              {serviceDetails.map((s) => (
                <option key={s.slug} value={s.en}>
                  {s.en} ({s.hi})
                </option>
              ))}
            </select>
          </label>
        </div>

        <label>
          <span>Plot Size &amp; Requirements <small>प्रोजेक्ट विवरण / प्लॉट साइज</small></span>
          <textarea
            rows={4}
            placeholder="e.g. 30x40 plot, G+1 home construction or interior design..."
            value={form.message}
            onChange={update("message")}
          />
        </label>

        <div className="contact-submit-row">
          <button type="submit" className="button gold-button">
            Submit Inquiry<small>संदेश तैयार करें</small>
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="button dark-button"
          >
            Chat on WhatsApp<small>WhatsApp पर भेजें</small>
          </a>
        </div>

        {submitted && (
          <div className="contact-success" role="status">
            <b>Thank you, {form.name}!</b>
            <p>
              Your inquiry is ready. Click WhatsApp or Email below to send it directly:
            </p>
            <div className="contact-success-links">
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="button gold-button">
                Send via WhatsApp<small>WhatsApp पर भेजें</small>
              </a>
              <a href={mailtoUrl} className="button dark-button">
                Send via Email<small>ईमेल से भेजें</small>
              </a>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
