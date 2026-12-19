import { reasons } from "../data/site";

const shots = [
  ["/images/jharkhand/dhanbad-coalfield.jpg", "Dhanbad coal mine conveyor tower and heavy haul truck at sunset"],
  ["/images/jharkhand/bokaro-maithon.jpg", "Maithon Dam and Bokaro Thermal Power Plant in Jharkhand"],
  ["/images/jharkhand/adivasi-culture.jpg", "Jharkhand Adivasi folk drummers and dancers celebrating"],
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="why section-pad">
      <div className="wrap why-layout">
        <div className="why-copy">
          <h2>
            Why Choose Manvi Construction?
            <span>क्यों चुनें मनवी कंस्ट्रक्शन?</span>
          </h2>
          <ul>
            {reasons.map((r) => (
              <li key={r}>
                <i>✓</i>
                <span>
                  {r.split("|")[1]}
                  <small>{r.split("|")[0]}</small>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="collage">
          <img className="collage-main" src={shots[0][0]} alt={shots[0][1]} loading="lazy" />
          <img src={shots[1][0]} alt={shots[1][1]} loading="lazy" />
          <img src={shots[2][0]} alt={shots[2][1]} loading="lazy" />
          <div className="stats">
            {[
              ["8+", "Years of Experience", "वर्ष का अनुभव"],
              ["250+", "Completed Projects", "पूर्ण प्रोजेक्ट्स"],
              ["150+", "Happy Clients", "खुश ग्राहक"],
            ].map((s) => (
              <div key={s[0]}>
                <b>{s[0]}</b>
                <span>
                  {s[1]}
                  <small>{s[2]}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
