"use client";

import { useEffect, useRef } from "react";
import styles from "./Hero.module.css";
import { Calendar, Phone } from "lucide-react";

export default function Hero() {
  const heroRef = useRef(null);

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <section ref={heroRef} className={styles.hero} id="home">
      {/* Background Ambient Glows */}
      <div className="ambient-glow" style={{ top: "10%", left: "-10%" }} />
      <div className="ambient-glow-cyan" style={{ bottom: "10%", right: "0%" }} />

      <div className="container">
        <div className={styles.grid}>
          {/* Left Side: Copywriting */}
          <div className={styles.textContent}>
            <span className={styles.salonName}>Aura Luxury Salon</span>
            <h1 className={styles.title}>
              Premium Grooming <br />& Styling Experience
            </h1>
            <p className={styles.description}>
              Professional haircuts, beard styling, facials, hair spa, and complete
              grooming services tailored for modern lifestyles. Experience grooming
              redefined in an environment of absolute comfort.
            </p>
            <div className={styles.ctaGroup}>
              <a
                href="#booking"
                className="btn-primary"
                onClick={(e) => scrollToSection(e, "#booking")}
              >
                <Calendar size={18} />
                Book Appointment
              </a>
              <a
                href="https://wa.me/1234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <Phone size={18} />
                Contact via WhatsApp
              </a>
            </div>
          </div>

          {/* Right Side: Showcase Image Card */}
          <div className={styles.imageContent}>
            <div className={styles.glowAmbient} />
            <div className={styles.imageWrapper}>
              <img
                src="/salon_hero.png"
                alt="AURA Premium Luxury Salon Interior"
                className={styles.heroImage}
                loading="eager"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Down Indicator */}
      <a
        href="#about"
        className={styles.scrollIndicator}
        onClick={(e) => scrollToSection(e, "#about")}
      >
        <span>Discover Aura</span>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollWheel} />
        </div>
      </a>
    </section>
  );
}
