"use client";

import styles from "./Services.module.css";
import {
  Scissors,
  Sparkles,
  Droplets,
  Paintbrush,
  Flower,
  Heart,
  Gift,
  Crown,
  ChevronRight,
} from "lucide-react";

export default function Services() {
  const servicesData = [
    {
      icon: <Scissors size={26} />,
      title: "Signature Haircut",
      desc: "Precision cuts, custom styling, and hot towel finish tailored to your lifestyle and facial structure.",
    },
    {
      icon: <Sparkles size={26} />,
      title: "Beard Styling & Shave",
      desc: "Traditional hot towel straight-razor shave, detailed beard sculpting, and premium beard oil conditioning.",
    },
    {
      icon: <Droplets size={26} />,
      title: "Revitalizing Hair Spa",
      desc: "Deep conditioning steam therapy, scalp detoxification, and nourishment to restore natural hair health.",
    },
    {
      icon: <Paintbrush size={26} />,
      title: "High-End Hair Coloring",
      desc: "Grey coverage, balayage, custom highlights, and global tones using ammonia-free organic colors.",
    },
    {
      icon: <Flower size={26} />,
      title: "Facial Treatments",
      desc: "Deep pore cleansing, charcoal masks, exfoliation, and targeted skin hydration treatments.",
    },
    {
      icon: <Heart size={26} />,
      title: "Therapeutic Head Massage",
      desc: "Calming acupressure scalp massage using warm organic essential oils to relieve stress and tension.",
    },
    {
      icon: <Gift size={26} />,
      title: "Bridal & Groom Packages",
      desc: "Complete luxury makeover packages including hair setup, skin prep, and detailed styling for your big day.",
    },
    {
      icon: <Crown size={26} />,
      title: "Aura Premium Grooming",
      desc: "The ultimate package: signature haircut, luxury beard sculpting, skin cleanup, and organic head massage.",
    },
  ];

  const handleBookRedirect = (e) => {
    e.preventDefault();
    const element = document.querySelector("#booking");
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
    <section className={styles.services} id="services">
      {/* Glow effect background */}
      <div className="ambient-glow-cyan" style={{ top: "20%", left: "5%" }} />
      <div className="ambient-glow" style={{ bottom: "10%", right: "5%" }} />

      <div className="container">
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>Our Services</span>
          <h2 className={styles.title}>Exquisite Grooming Menu</h2>
          <p className={styles.subtitle}>
            Explore our curated menu of high-end barbering and styling services designed to enhance your comfort and aesthetic.
          </p>
        </div>

        {/* Services Grid */}
        <div className={styles.grid}>
          {servicesData.map((service, index) => (
            <div key={index} className={styles.card}>
              <div className={styles.iconWrapper}>{service.icon}</div>
              <h3 className={styles.cardTitle}>{service.title}</h3>
              <p className={styles.cardDescription}>{service.desc}</p>
              <a href="#booking" className={styles.cardFooter} onClick={handleBookRedirect}>
                Book Service
                <ChevronRight size={16} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
