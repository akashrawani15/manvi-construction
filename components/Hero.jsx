"use client";
import { useEffect, useState } from "react";
import { heroSlides } from "../data/site";

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [paused]);

  const go = (dir) => {
    setActive((prev) => (prev + dir + heroSlides.length) % heroSlides.length);
  };

  return (
    <section
      id="home"
      className="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Jharkhand Construction Showcase"
    >
      <div className="hero-slides" aria-hidden="true">
        {heroSlides.map((slide, idx) => (
          <div
            key={slide.image}
            className={`hero-slide${idx === active ? " active" : ""}`}
            style={{ backgroundImage: `url("${slide.image}")` }}
            role="img"
            aria-label={slide.alt}
          />
        ))}
      </div>
      <div className="hero-shade" />
      <div className="wrap hero-content">
        <p className="eyebrow">Your Trusted Construction Partner in Jharkhand • अपना झारखंड, अपना विश्वास</p>
        <h1>
          हम बनाते हैं,
          <br />
          <em>आपके सपनों का घर</em>
        </h1>
        <h2>We Build Your Dreams</h2>
        <p className="hero-copy">
          Quality, Trust &amp; Timely Delivery –
          <br />
          Setting New Standards in Jharkhand.
        </p>
        <p className="hero-copy english">
          गुणवत्ता, विश्वास और समय पर पूर्णता के साथ
          <br />
          झारखंड में निर्माण का एक नया मानक।
        </p>
        <div className="hero-actions">
          <a className="button gold-button" href="#services">
            Explore Services<small>हमारी सेवाएं देखें</small>
          </a>
          <a className="button outline-button" href="#projects">
            View Projects<small>हमारे प्रोजेक्ट्स देखें</small>
          </a>
        </div>
      </div>

      <div className="wrap hero-carousel-controls">
        <div className="hero-tag">
          <span>{heroSlides[active].tagEn}</span>
          <small>{heroSlides[active].tagHi}</small>
        </div>
        <div className="hero-nav-group">
          <button
            type="button"
            className="hero-arrow"
            onClick={() => go(-1)}
            aria-label="Previous slide"
          >
            ‹
          </button>
          <div className="hero-dots" role="tablist" aria-label="Choose slide">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.image}
                type="button"
                role="tab"
                aria-selected={idx === active}
                aria-label={`Slide ${idx + 1}: ${slide.tagEn}`}
                className={`hero-dot${idx === active ? " active" : ""}`}
                onClick={() => setActive(idx)}
              />
            ))}
          </div>
          <button
            type="button"
            className="hero-arrow"
            onClick={() => go(1)}
            aria-label="Next slide"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
