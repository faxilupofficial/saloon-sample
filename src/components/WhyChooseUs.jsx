"use client";

import styles from "./WhyChooseUs.module.css";
import {
  Users,
  ShieldCheck,
  Gem,
  MessageSquare,
  Cpu,
  ThumbsUp,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Users size={24} />,
      title: "Experienced Stylists",
      desc: "Our professionals possess years of international expertise in cutting-edge styles and classic barbering.",
    },
    {
      icon: <ShieldCheck size={24} />,
      title: "Hygienic Environment",
      desc: "We practice surgical-grade tool sanitization, single-use capes, and keep our lounges pristine.",
    },
    {
      icon: <Gem size={24} />,
      title: "Affordable Premium Services",
      desc: "We deliver 5-star salon experiences, top-tier products, and high hospitality at competitive pricing.",
    },
    {
      icon: <MessageSquare size={24} />,
      title: "Personalized Consultation",
      desc: "We analyze hair texture, growth patterns, and facial structure before advising on your perfect styling look.",
    },
    {
      icon: <Cpu size={24} />,
      title: "Modern Equipment",
      desc: "Equipped with state-of-the-art hair therapy systems, ergonomic chairs, and high-frequency steamers.",
    },
    {
      icon: <ThumbsUp size={24} />,
      title: "Customer Satisfaction",
      desc: "Our priority is your comfort. Enjoy premium refreshments, ambient music, and a satisfying style outcome.",
    },
  ];

  return (
    <section className={styles.whyChooseUs} id="why-us">
      {/* Background Glows */}
      <div className="ambient-glow" style={{ top: "15%", right: "10%" }} />
      <div className="ambient-glow-cyan" style={{ bottom: "20%", left: "5%" }} />

      <div className="container">
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.tagline}>Why Choose Us</span>
          <h2 className={styles.title}>The Art of Perfection</h2>
          <p className={styles.subtitle}>
            We combine mastery, modern technology, and exceptional hospitality to deliver an unparalleled grooming experience.
          </p>
        </div>

        {/* Features Grid */}
        <div className={styles.grid}>
          {features.map((feature, index) => {
            const indexStr = String(index + 1).padStart(2, "0");
            return (
              <div key={index} className={styles.card}>
                <div className={styles.cardNumber}>{indexStr}</div>
                <div className={styles.iconWrapper}>{feature.icon}</div>
                <h3 className={styles.cardTitle}>{feature.title}</h3>
                <p className={styles.cardDescription}>{feature.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
