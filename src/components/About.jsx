"use client";

import styles from "./About.module.css";
import { Users, Shield, Sparkles, Award } from "lucide-react";

export default function About() {
  const stats = [
    {
      icon: <Users size={24} className={styles.statIcon} />,
      title: "Master Stylists",
      desc: "Handpicked artisans with continuous international training.",
    },
    {
      icon: <Shield size={24} className={styles.statIcon} />,
      title: "Gold-Standard Hygiene",
      desc: "100% medical-grade sterilization for all grooming tools.",
    },
    {
      icon: <Sparkles size={24} className={styles.statIcon} />,
      title: "Bespoke Consulting",
      desc: "Style counseling tailored to your facial structure.",
    },
    {
      icon: <Award size={24} className={styles.statIcon} />,
      title: "Luxury Brands",
      desc: "We exclusively use top-tier organic, skin-safe formulations.",
    },
  ];

  return (
    <section className={styles.about} id="about">
      <div className="ambient-glow" style={{ top: "30%", right: "-10%" }} />

      <div className="container">
        <div className={styles.grid}>
          {/* Left: Image with floating badge */}
          <div className={styles.imageContent}>
            <div className={styles.imageWrapper}>
              <img
                src="/salon_about.png"
                alt="Stylist grooming client"
                className={styles.aboutImage}
                loading="lazy"
              />
              <div className={styles.experienceBadge}>
                <span className={styles.expYears}>12+</span>
                <span className={styles.expText}>Years of Mastery</span>
              </div>
            </div>
          </div>

          {/* Right: Section copy */}
          <div className={styles.textContent}>
            <span className={styles.sectionTag}>About Aura</span>
            <h2 className={styles.title}>
              Redefining Grooming & Luxury Barbering
            </h2>
            <p className={styles.description}>
              Founded in 2014, AURA has established itself as the sanctuary of premium grooming.
              We believe that styling is not just a service—it is a form of self-expression.
              Our salon merges classic Italian barbering heritage with avant-garde styling, 
              offering modern individuals a curated sanctuary to refine their personal brand.
            </p>

            {/* Sub-features grid */}
            <div className={styles.statsGrid}>
              {stats.map((stat, i) => (
                <div key={i} className={styles.statCard}>
                  {stat.icon}
                  <h3 className={styles.statTitle}>{stat.title}</h3>
                  <p className={styles.statDesc}>{stat.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
