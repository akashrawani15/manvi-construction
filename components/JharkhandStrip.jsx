import { places } from "../data/site";

export default function JharkhandStrip() {
  return (
    <section className="places section-pad">
      <div className="jharkhand-motif" aria-hidden="true" />
      <div className="wrap">
        <h2 className="center-title">
          Proudly Building on the Land of Jharkhand
          <span>हम गर्व से झारखंड की धरती पर निर्माण कर रहे हैं</span>
        </h2>
        <p className="places-subtag">
          ✦ Apna Jharkhand, Apna Ghar, Apna Vishwas • जय जोहार ✦
        </p>
        <div className="places-grid">
          {places.map(([hi, en, img]) => (
            <article className="place" key={en}>
              <img src={img} alt={en} loading="lazy" />
              <p>
                {en}
                <small>{hi}</small>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
